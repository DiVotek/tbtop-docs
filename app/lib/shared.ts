import { createGetUrl } from "fumadocs-core/source";

export const appName = "Tabletop Docs";
export const siteUrl = "https://docs.tbtop.dev";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";
export const docsContentRoute = "/llms.mdx/docs";

export const gitConfig = {
	user: "DiVotek",
	repo: "tbtop",
	/** This site's own repo, where the pages under content/docs live. */
	docsRepo: "tbtop-docs",
	branch: "main",
};

/**
 * The tbtop/admin release these docs describe. The only place this pins —
 * bump it here, then rerun `npm run sync:api` to refresh content/docs/(admin)/api.
 */
export const PINNED_TAG = "v0.10.1";

/**
 * The tbtop/cms release content/docs/cms describes. Both CMS packages
 * (Composer tbtop/cms, npm @tbtop/cms) share this one version, which is
 * independent of tbtop/admin's PINNED_TAG.
 */
export const CMS_TAG = "v0.10.0";

/**
 * The tbtop/spatie-media-library release content/docs/(admin)/packages/media-library.mdx
 * describes. The package releases independently of tbtop/admin.
 */
export const MEDIA_LIBRARY_TAG = "v0.3.0";

// Own Umami site, not tbtop.dev's; `domains` keeps dev and previews out of stats.
export const umami = {
	src: "https://analytics.divotek.com/script.js",
	websiteId: "a3681f05-47f3-4b4d-9471-e598f25a8350",
	domains: "docs.tbtop.dev",
};

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
	const segments = [...page.slugs, "content.md"];

	return { segments, url: getContentUrl(segments, page.locale) };
}
