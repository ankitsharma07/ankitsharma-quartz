import type { QuartzComponent } from "./types"
import { resolveRelative } from "../util/path"
import style from "./styles/product.scss"

export const ProductHeader: QuartzComponent = ({ fileData }) => {
  const product = fileData.frontmatter
  if (!product) return null

  return (
    <>
      <div class="product-header">
        {typeof product.icon === "string" && (
          <img class="product-icon" src={product.icon} alt="" width="84" height="84" />
        )}
        <div>
          <h1 class="article-title">{product.title}</h1>
          <p>{product.description}</p>
        </div>
      </div>
      {Array.isArray(product.screenshots) && (
        <figure class="product-screens" aria-label={`${product.title} screenshots`}>
          {product.screenshots.map(({ src, alt }) => (
            <a href={src}>
              <img src={src} alt={alt} />
            </a>
          ))}
        </figure>
      )}
    </>
  )
}

ProductHeader.css = style

export const ProductList: QuartzComponent = ({ fileData, allFiles }) => (
  <ul class="product-list">
    {allFiles.map(({ slug, frontmatter }) => (
      <li>
        <a class="internal" href={resolveRelative(fileData.slug!, slug!)}>
          {typeof frontmatter?.icon === "string" && (
            <img src={frontmatter.icon} alt="" width="64" height="64" />
          )}
          <div>
            <h2>{frontmatter?.title}</h2>
            <p>{frontmatter?.description}</p>
          </div>
        </a>
      </li>
    ))}
  </ul>
)
