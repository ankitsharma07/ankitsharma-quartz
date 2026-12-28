import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { scenes } from "./scenes"
import style from "./styles/illustration.scss"

type Scene = keyof typeof scenes

// pages that have no source file, or no date in their frontmatter
const sceneBySlug: Record<string, Scene> = {
  "musings/index": "sailboat",
  papershelf: "papers",
}

const Illustration: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  const choice = fileData.frontmatter?.illustration
  if (choice === false) return null
  if (choice !== undefined && !Object.hasOwn(scenes, String(choice))) {
    throw new Error(
      `Unknown illustration "${choice}" in ${fileData.slug}. Available: ${Object.keys(scenes).join(", ")}. Run "npm run illustrations" to see them.`,
    )
  }

  const name = (choice as Scene | undefined) ?? sceneBySlug[fileData.slug!] ?? "hills"
  return (
    <svg
      class={classNames(displayClass, "illustration")}
      viewBox="0 0 720 150"
      aria-hidden="true"
      focusable="false"
    >
      {scenes[name]}
    </svg>
  )
}

Illustration.css = style

export default (() => Illustration) satisfies QuartzComponentConstructor
