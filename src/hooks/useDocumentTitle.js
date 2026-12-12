import { useEffect } from "react";
import { siteConfig } from "../utils/constant.jsx";

function upsertMeta(attribute, key, content) {
  if (!content) {
    return;
  }

  let element = document.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", href);
}

export function useDocumentTitle(title, description, path) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }

    if (title) {
      upsertMeta("property", "og:title", title);
      upsertMeta("name", "twitter:title", title);
    }

    if (path) {
      const pathname = path === "/" ? "/" : path;
      const canonicalUrl = `${siteConfig.url}${pathname}`;
      upsertCanonical(canonicalUrl);
      upsertMeta("property", "og:url", canonicalUrl);
      upsertMeta("name", "robots", "index, follow, max-image-preview:large");
    } else if (path === null) {
      upsertMeta("name", "robots", "noindex, follow");
    }
  }, [title, description, path]);
}
