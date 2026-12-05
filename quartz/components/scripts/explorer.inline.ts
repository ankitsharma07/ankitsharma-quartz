import { FileTrieNode } from "../../util/fileTrie"
import { FullSlug, resolveRelative, simplifySlug } from "../../util/path"
import { ContentDetails } from "../../plugins/emitters/contentIndex"

type MaybeHTMLElement = HTMLElement | undefined

interface ParsedOptions {
  folderClickBehavior: "collapse" | "link"
  folderDefaultState: "collapsed" | "open"
  useSavedState: boolean
  sortFn: (a: FileTrieNode, b: FileTrieNode) => number
  filterFn: (node: FileTrieNode) => boolean
  mapFn: (node: FileTrieNode) => void
  order: "sort" | "filter" | "map"[]
}

type FolderState = {
  path: string
  collapsed: boolean
}

let currentExplorerState: Array<FolderState>

function setupSheet(explorer: HTMLElement) {
  const sheet = explorer.querySelector<HTMLElement>(".explorer-content")!
  const handle = sheet.querySelector<HTMLElement>(".sheet-header")!
  const mobileButton = explorer.querySelector<HTMLButtonElement>(".mobile-explorer")!
  const backdrop = explorer.querySelector<HTMLButtonElement>(".sheet-backdrop")!
  const buttons = explorer.querySelectorAll<HTMLButtonElement>(".explorer-toggle")
  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  let mobile = mobileButton.offsetWidth > 0
  let pointer: number | null = null
  let startY = 0
  let startOffset = 0
  let height = 0
  let frame = 0
  let offset = 0

  function stopDrag() {
    cancelAnimationFrame(frame)
    frame = 0
    const captured = pointer
    pointer = null
    if (captured !== null && handle.hasPointerCapture(captured)) {
      handle.releasePointerCapture(captured)
    }
    sheet.classList.remove("dragging")
    sheet.style.removeProperty("--sheet-offset")
  }

  const background = new Set<HTMLElement>()
  function restoreBackground() {
    for (const element of background) element.inert = false
    background.clear()
  }

  function setOpen(open: boolean) {
    stopDrag()
    explorer.classList.toggle("collapsed", !open)
    for (const button of buttons) button.setAttribute("aria-expanded", String(open))
    document.documentElement.classList.toggle("mobile-no-scroll", mobile && open)
    sheet.inert = !open
    if (!open) sheet.classList.remove("sheet-full")
    if (mobile && open) {
      explorer.setAttribute("role", "dialog")
      explorer.setAttribute("aria-modal", "true")
      explorer.setAttribute("aria-label", "Navigation")
      mobileButton.setAttribute("aria-label", "Close navigation")
      // Keep the sheet and its close button interactive, including for screen readers.
      for (let node: HTMLElement | null = explorer; node && node !== document.body; node = node.parentElement) {
        for (const sibling of node.parentElement!.children) {
          if (sibling instanceof HTMLElement && sibling !== node && !sibling.inert) {
            sibling.inert = true
            background.add(sibling)
          }
        }
      }
      const initialFocus = sheet.querySelector<HTMLElement>("a[href], button") ?? sheet
      initialFocus.focus({ preventScroll: true })
    } else {
      restoreBackground()
      explorer.removeAttribute("role")
      explorer.removeAttribute("aria-modal")
      explorer.removeAttribute("aria-label")
      mobileButton.setAttribute("aria-label", "Navigation")
    }
  }

  setOpen(!mobile)
  mobileButton.classList.remove("hide-until-loaded")
  for (const button of buttons) {
    button.addEventListener("click", () => setOpen(explorer.classList.contains("collapsed")), options)
  }
  function dismiss() {
    setOpen(false)
    mobileButton.focus({ preventScroll: true })
  }
  backdrop.addEventListener("click", dismiss, options)
  explorer.addEventListener("keydown", (event) => {
    if (!mobile || explorer.classList.contains("collapsed")) return
    if (event.key === "Escape") {
      event.stopPropagation()
      dismiss()
    }
    if (event.key === "Tab") {
      const links = Array.from(sheet.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)"))
        .filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0)
      const last = links.at(-1) ?? mobileButton
      if (event.shiftKey && document.activeElement === mobileButton) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        mobileButton.focus()
      }
    }
  }, options)
  window.addEventListener("resize", () => {
    const nowMobile = mobileButton.offsetWidth > 0
    if (mobile !== nowMobile) {
      mobile = nowMobile
      setOpen(!mobile)
    }
  }, options)

  handle.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || pointer !== null) return
    height = sheet.getBoundingClientRect().height
    startOffset = new DOMMatrixReadOnly(getComputedStyle(sheet).transform).m42
    startY = event.clientY
    pointer = event.pointerId
    sheet.style.setProperty("--sheet-offset", startOffset + "px")
    sheet.classList.add("dragging")
    handle.setPointerCapture(pointer)
  }, options)
  handle.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointer) return
    offset = Math.max(0, Math.min(height, startOffset + event.clientY - startY))
    if (!frame) frame = requestAnimationFrame(() => {
      sheet.style.setProperty("--sheet-offset", offset + "px")
      frame = 0
    })
  }, options)
  handle.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointer) return
    const distance = event.clientY - startY
    stopDrag()
    if (distance > 50) dismiss()
    else if (distance < -50) sheet.classList.add("sheet-full")
  }, options)
  handle.addEventListener("lostpointercapture", (event) => {
    if (event.pointerId === pointer) stopDrag()
  }, options)
  window.addCleanup(() => {
    stopDrag()
    restoreBackground()
    listeners.abort()
    document.documentElement.classList.remove("mobile-no-scroll")
  })
}

function toggleFolder(evt: MouseEvent) {
  evt.stopPropagation()
  const target = evt.target as MaybeHTMLElement
  if (!target) return

  // Check if target was svg icon or button
  const isSvg = target.nodeName === "svg"

  // corresponding <ul> element relative to clicked button/folder
  const folderContainer = (
    isSvg
      ? // svg -> div.folder-container
        target.parentElement
      : // button.folder-button -> div -> div.folder-container
        target.parentElement?.parentElement
  ) as MaybeHTMLElement
  if (!folderContainer) return
  const childFolderContainer = folderContainer.nextElementSibling as MaybeHTMLElement
  if (!childFolderContainer) return

  childFolderContainer.classList.toggle("open")

  // Collapse folder container
  const isCollapsed = !childFolderContainer.classList.contains("open")
  setFolderState(childFolderContainer, isCollapsed)

  const currentFolderState = currentExplorerState.find(
    (item) => item.path === folderContainer.dataset.folderpath,
  )
  if (currentFolderState) {
    currentFolderState.collapsed = isCollapsed
  } else {
    currentExplorerState.push({
      path: folderContainer.dataset.folderpath as FullSlug,
      collapsed: isCollapsed,
    })
  }

  const stringifiedFileTree = JSON.stringify(currentExplorerState)
  localStorage.setItem("fileTree", stringifiedFileTree)
}

function createFileNode(currentSlug: FullSlug, node: FileTrieNode): HTMLLIElement {
  const template = document.getElementById("template-file") as HTMLTemplateElement
  const clone = template.content.cloneNode(true) as DocumentFragment
  const li = clone.querySelector("li") as HTMLLIElement
  const a = li.querySelector("a") as HTMLAnchorElement
  a.href = resolveRelative(currentSlug, node.slug)
  a.dataset.for = node.slug
  a.textContent = node.displayName

  if (currentSlug === node.slug) {
    a.classList.add("active")
  }

  return li
}

function createFolderNode(
  currentSlug: FullSlug,
  node: FileTrieNode,
  opts: ParsedOptions,
): HTMLLIElement {
  const template = document.getElementById("template-folder") as HTMLTemplateElement
  const clone = template.content.cloneNode(true) as DocumentFragment
  const li = clone.querySelector("li") as HTMLLIElement
  const folderContainer = li.querySelector(".folder-container") as HTMLElement
  const titleContainer = folderContainer.querySelector("div") as HTMLElement
  const folderOuter = li.querySelector(".folder-outer") as HTMLElement
  const ul = folderOuter.querySelector("ul") as HTMLUListElement

  const folderPath = node.slug
  folderContainer.dataset.folderpath = folderPath

  if (opts.folderClickBehavior === "link") {
    // Replace button with link for link behavior
    const button = titleContainer.querySelector(".folder-button") as HTMLElement
    const a = document.createElement("a")
    a.href = resolveRelative(currentSlug, folderPath)
    a.dataset.for = folderPath
    a.className = "folder-title"
    a.textContent = node.displayName
    button.replaceWith(a)
  } else {
    const span = titleContainer.querySelector(".folder-title") as HTMLElement
    span.textContent = node.displayName
  }

  // if the saved state is collapsed or the default state is collapsed
  const isCollapsed =
    currentExplorerState.find((item) => item.path === folderPath)?.collapsed ??
    opts.folderDefaultState === "collapsed"

  // if this folder is a prefix of the current path we
  // want to open it anyways
  const simpleFolderPath = simplifySlug(folderPath)
  const folderIsPrefixOfCurrentSlug =
    simpleFolderPath === currentSlug.slice(0, simpleFolderPath.length)

  if (!isCollapsed || folderIsPrefixOfCurrentSlug) {
    folderOuter.classList.add("open")
  }

  for (const child of node.children) {
    const childNode = child.isFolder
      ? createFolderNode(currentSlug, child, opts)
      : createFileNode(currentSlug, child)
    ul.appendChild(childNode)
  }

  return li
}

async function setupExplorer(currentSlug: FullSlug) {
  const allExplorers = document.querySelectorAll("div.explorer") as NodeListOf<HTMLElement>

  for (const explorer of allExplorers) {
    setupSheet(explorer)
    const dataFns = JSON.parse(explorer.dataset.dataFns || "{}")
    const opts: ParsedOptions = {
      folderClickBehavior: (explorer.dataset.behavior || "collapse") as "collapse" | "link",
      folderDefaultState: (explorer.dataset.collapsed || "collapsed") as "collapsed" | "open",
      useSavedState: explorer.dataset.savestate === "true",
      order: dataFns.order || ["filter", "map", "sort"],
      sortFn: new Function("return " + (dataFns.sortFn || "undefined"))(),
      filterFn: new Function("return " + (dataFns.filterFn || "undefined"))(),
      mapFn: new Function("return " + (dataFns.mapFn || "undefined"))(),
    }

    // Get folder state from local storage
    const storageTree = localStorage.getItem("fileTree")
    const serializedExplorerState = storageTree && opts.useSavedState ? JSON.parse(storageTree) : []
    const oldIndex = new Map<string, boolean>(
      serializedExplorerState.map((entry: FolderState) => [entry.path, entry.collapsed]),
    )

    const data = await fetchData
    const entries = [...Object.entries(data)] as [FullSlug, ContentDetails][]
    const trie = FileTrieNode.fromEntries(entries)

    // Apply functions in order
    for (const fn of opts.order) {
      switch (fn) {
        case "filter":
          if (opts.filterFn) trie.filter(opts.filterFn)
          break
        case "map":
          if (opts.mapFn) trie.map(opts.mapFn)
          break
        case "sort":
          if (opts.sortFn) trie.sort(opts.sortFn)
          break
      }
    }

    // Get folder paths for state management
    const folderPaths = trie.getFolderPaths()
    currentExplorerState = folderPaths.map((path) => {
      const previousState = oldIndex.get(path)
      return {
        path,
        collapsed:
          previousState === undefined ? opts.folderDefaultState === "collapsed" : previousState,
      }
    })

    const explorerUl = explorer.querySelector(".explorer-ul")
    if (!explorerUl) continue

    // Clear existing content to prevent duplicates
    explorerUl.innerHTML = ""

    // Create and insert new content
    const fragment = document.createDocumentFragment()
    for (const child of trie.children) {
      const node = child.isFolder
        ? createFolderNode(currentSlug, child, opts)
        : createFileNode(currentSlug, child)

      fragment.appendChild(node)
    }
    explorerUl.appendChild(fragment)

    // restore explorer scrollTop position if it exists
    const scrollTop = sessionStorage.getItem("explorerScrollTop")
    if (scrollTop) {
      explorerUl.scrollTop = parseInt(scrollTop)
    } else {
      // try to scroll to the active element if it exists
      const activeElement = explorerUl.querySelector(".active")
      if (activeElement && !explorer.classList.contains("collapsed")) {
        activeElement.scrollIntoView({ block: "nearest", behavior: "instant" })
      }
    }

    // Set up folder click handlers
    if (opts.folderClickBehavior === "collapse") {
      const folderButtons = explorer.getElementsByClassName(
        "folder-button",
      ) as HTMLCollectionOf<HTMLElement>
      for (const button of folderButtons) {
        button.addEventListener("click", toggleFolder)
        window.addCleanup(() => button.removeEventListener("click", toggleFolder))
      }
    }

    const folderIcons = explorer.getElementsByClassName(
      "folder-icon",
    ) as HTMLCollectionOf<HTMLElement>
    for (const icon of folderIcons) {
      icon.addEventListener("click", toggleFolder)
      window.addCleanup(() => icon.removeEventListener("click", toggleFolder))
    }
  }
}

document.addEventListener("prenav", async () => {
  // save explorer scrollTop position
  const explorer = document.querySelector(".explorer-ul")
  if (!explorer) return
  sessionStorage.setItem("explorerScrollTop", explorer.scrollTop.toString())
})

document.addEventListener("nav", async (e: CustomEventMap["nav"]) => {
  const currentSlug = e.detail.url
  await setupExplorer(currentSlug)
})

function setFolderState(folderElement: HTMLElement, collapsed: boolean) {
  return collapsed ? folderElement.classList.remove("open") : folderElement.classList.add("open")
}
