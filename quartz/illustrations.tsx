// Writes a gallery of every page illustration and opens it: `npm run illustrations`
import { execFileSync } from "child_process"
import { mkdirSync, writeFileSync } from "fs"
import path from "path"
import { render } from "preact-render-to-string"
import { compile } from "sass"
import { scenes } from "./components/scenes"

const css = compile("quartz/components/styles/illustration.scss").css
const cards = Object.entries(scenes)
  .map(([name, scene]) => {
    const svg = render(
      <svg class="illustration" viewBox="0 0 720 150">
        {scene}
      </svg>,
    )
    return `<button data-name="${name}">${svg}<code>illustration: ${name}</code></button>`
  })
  .join("")

const html = `<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<title>Illustrations</title>
<style>
:root { color-scheme: light dark; --light: light-dark(#faf8f8, #161618); --dark: light-dark(#2b2b2b, #ebebec);
  --illustration-accent: light-dark(#bc6446, #d9825f); --illustration-stone: light-dark(#b3b3a9, #77776f); }
body { margin: 0 auto; max-width: 1200px; padding: 2rem; background: var(--light); color: var(--dark); font: 16px system-ui; }
input { font: inherit; padding: 0.6rem 0.8rem; width: 16rem; }
main { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; margin-top: 1.5rem; }
button { all: unset; box-sizing: border-box; cursor: pointer; padding: 1rem; border-radius: 8px; outline: 1px solid #8884; }
button:hover, button:focus-visible { outline: 2px solid var(--illustration-accent); }
button[hidden] { display: none; }
${css}
.illustration { margin: 0 0 1rem; }
</style>
<h1>Illustrations</h1>
<p>Click one to copy its line, then paste it into the post's frontmatter.</p>
<input type="search" placeholder="Filter by name" aria-label="Filter by name" autofocus>
<main>${cards}</main>
<script>
const cards = [...document.querySelectorAll("button")]
document.querySelector("input").oninput = (e) =>
  cards.forEach((c) => (c.hidden = !c.dataset.name.includes(e.target.value.trim().toLowerCase())))
cards.forEach((c) => (c.onclick = async () => {
  const label = c.querySelector("code"), line = "illustration: " + c.dataset.name
  await navigator.clipboard.writeText(line)
  label.textContent = "Copied"
  setTimeout(() => (label.textContent = line), 1200)
}))
</script>
</html>`

const file = path.resolve("quartz/.quartz-cache/illustrations.html")
mkdirSync(path.dirname(file), { recursive: true })
writeFileSync(file, html)
console.log(`${Object.keys(scenes).length} illustrations: ${file}`)
if (process.platform === "darwin") execFileSync("open", [file])
