import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

const SITE_URL = "https://setech.pk";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const DEFAULT_KEYWORDS =
  "SE TECH, software development Pakistan, software development Dubai, SetCRM, SETCONNEQ, omnichannel contact center, custom software, CRM development, cloud solutions, API integrations";

function upsertMeta(key: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(key: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

export function SEO({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  canonical,
  author = "SE TECH (Pvt) Ltd",
  publishedTime,
  modifiedTime,
  noindex = false,
}: SEOProps) {
  const location = useLocation();
  const normalizedPath =
    location.pathname.length > 1
      ? location.pathname.replace(/\/+$/, "")
      : "/";
  const fullUrl = canonical || `${SITE_URL}${normalizedPath}`;
  const fullTitle = title.includes("SE TECH") ? title : `${title} | SE TECH`;
  const robots = noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  useEffect(() => {
    document.title = fullTitle;
    document.documentElement.lang = "en";

    upsertMeta("title", fullTitle);
    upsertMeta("description", description);
    upsertMeta("keywords", keywords);
    upsertMeta("author", author);
    upsertMeta("robots", robots);

    upsertMeta("og:title", fullTitle, true);
    upsertMeta("og:description", description, true);
    upsertMeta("og:type", ogType, true);
    upsertMeta("og:url", fullUrl, true);
    upsertMeta("og:image", ogImage, true);
    upsertMeta("og:image:alt", title, true);
    upsertMeta("og:site_name", "SE TECH", true);
    upsertMeta("og:locale", "en_US", true);

    upsertMeta("twitter:card", "summary_large_image");
    upsertMeta("twitter:url", fullUrl);
    upsertMeta("twitter:title", fullTitle);
    upsertMeta("twitter:description", description);
    upsertMeta("twitter:image", ogImage);
    upsertMeta("twitter:image:alt", title);

    if (publishedTime) {
      upsertMeta("article:published_time", publishedTime, true);
    } else {
      removeMeta("article:published_time", true);
    }

    if (modifiedTime) {
      upsertMeta("article:modified_time", modifiedTime, true);
    } else {
      removeMeta("article:modified_time", true);
    }

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", fullUrl);
  }, [
    fullTitle,
    title,
    description,
    keywords,
    ogImage,
    ogType,
    fullUrl,
    author,
    robots,
    publishedTime,
    modifiedTime,
  ]);

  return null;
}
