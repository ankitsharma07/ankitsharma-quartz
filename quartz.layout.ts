import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { ProductHeader } from "./quartz/components/Product"
import type { QuartzComponent } from "./quartz/components/types"
import { SimpleSlug } from "./quartz/util/path"

const recentNotes = [
  Component.RecentNotes({
    title: "posts",
    limit: 4,
    filter: (f) =>
      f.slug!.startsWith("posts/") && f.slug! !== "posts/index" && !f.frontmatter?.noindex,
    linkToMore: "posts/" as SimpleSlug,
    showTags: false,
    showDate: true,
  }),

  Component.RecentNotes({
    title: "musings",
    limit: 2,
    filter: (f) => f.slug!.startsWith("musings/"),
    linkToMore: "musings/" as SimpleSlug,
    showTags: false,
    showDate: true,
  }),

  Component.RecentNotes({
    title: "products",
    filter: (f) =>
      f.slug!.startsWith("products/") && f.slug !== "products/index" && !f.frontmatter?.noindex,
    linkToMore: "products/" as SimpleSlug,
    showTags: false,
    showDate: false,
  }),
]

const leftSidebar: PageLayout["left"] = [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
        components: [
            {
                Component: Component.Search(),
                grow: true,
            },
            { Component: Component.Darkmode() },
        ],
    }),
    Component.Explorer({
        title: "", // Remove the title text
        folderDefaultState: "open", // Always expanded
        filterFn: (node) => {
            return !node.isFolder &&
                   !node.slug.includes("/") &&
                   node.slugSegment !== "tags" &&
                   node.slugSegment !== "index"
        },
        additionalContent: recentNotes
    }),
]

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
    head: Component.Head(),
    header: [],
    afterBody: [],
    footer: Component.Footer({
        links: {
            "Subscribe via RSS": "/index.xml",
            GitHub: "https://github.com/ankitsharma07",
            "Twitter": "https://x.com/nezubn",
            "Tags": "https://nezubn.com/tags/",
        },
    }),
}

const outsideProducts = (component: QuartzComponent) =>
    Component.ConditionalRender({
        component,
        condition: ({ fileData }) => !fileData.slug?.startsWith("products/"),
    })

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
    beforeBody: [
        Component.ConditionalRender({
            component: Component.Breadcrumbs(),
            condition: (page) => page.fileData.slug !== "index",
        }),
        Component.ConditionalRender({
            component: ProductHeader,
            condition: ({ fileData }) => !!fileData.slug?.startsWith("products/"),
        }),
        outsideProducts(Component.ArticleTitle()),
        outsideProducts(Component.ContentMeta()),
        outsideProducts(Component.TagList()),
        outsideProducts(Component.Illustration()),
    ],
    left: leftSidebar,
    right: [
        Component.TableOfContents(),
        outsideProducts(Component.Graph()),
        outsideProducts(Component.Backlinks()),
    ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
    beforeBody: [
        Component.Breadcrumbs(),
        Component.ArticleTitle(),
        outsideProducts(Component.ContentMeta()),
        outsideProducts(Component.Illustration()),
    ],
    left: leftSidebar,
    right: [],
}
