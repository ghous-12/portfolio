const SITE_URL = "https://www.syedghous.com";

export const defaultShareImage = {
  url: `${SITE_URL}/profile/portrait.png`,
  alt: "Portrait of Syed Ghous Mohiuddin",
  width: 400,
  height: 400,
};

const spiegelmaxStorefront = {
  url: `${SITE_URL}/spiegelmax/Spiegelmax-1.webp`,
  alt: "Spiegelmax Münster mirror configurator with live preview, dimension labels, and configuration sidebar",
  width: 1919,
  height: 941,
};

const spiegelmaxCaseStudy = {
  url: `${SITE_URL}/case-studies/spiegelmax/new.webp`,
  alt: "Fourth UI redesign of the Spiegelmax configurator showing a live-preview stage and categorized configuration menu",
  width: 1700,
  height: 836,
};

const curriculaCover = {
  url: `${SITE_URL}/curricula/cover.png`,
  alt: "Curricula Harvard resume builder with editor sidebar and live A4 preview",
  width: 475,
  height: 297,
};

export const routeShareImages = {
  "/": defaultShareImage,
  "/projects": spiegelmaxStorefront,
  "/services": spiegelmaxStorefront,
  "/case-study": spiegelmaxCaseStudy,
  "/services/shopify-development": spiegelmaxStorefront,
  "/services/shopify-product-configurators": spiegelmaxStorefront,
  "/services/react-development": curriculaCover,
  "/projects/mirror-configurator": spiegelmaxStorefront,
  "/case-study/spiegelmax": spiegelmaxStorefront,
  "/projects/curricula": curriculaCover,
  "/case-study/curricula": curriculaCover,
  "/projects/brief-forge": {
    url: `${SITE_URL}/brief-forge/cover.png`,
    alt: "Brief Forge wizard asking what the business does and what the project is for",
    width: 475,
    height: 297,
  },
  "/projects/page-pulse": {
    url: `${SITE_URL}/page-pulse/cover.png`,
    alt: "Page Pulse mobile score 100 with lab metrics for example.com",
    width: 475,
    height: 297,
  },
  "/projects/import-pilot": {
    url: `${SITE_URL}/import-pilot/import-pilot-1.webp`,
    alt: "npm package page for import-pilot showing install command and README",
    width: 1904,
    height: 920,
  },
  "/projects/mini-rte": {
    url: `${SITE_URL}/mini-rte/mini-rte-4.webp`,
    alt: "npm package page for mini-rte describing the React rich text editor",
    width: 1901,
    height: 978,
  },
};

export function getShareImage(path) {
  if (!path) {
    return defaultShareImage;
  }

  return routeShareImages[path] || defaultShareImage;
}
