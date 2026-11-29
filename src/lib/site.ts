/**
 * Public base URL used for metadata, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL to the production domain before launch;
 * the fallback is an explicit placeholder, not a real domain.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://daywise.example").replace(/\/+$/, "");
