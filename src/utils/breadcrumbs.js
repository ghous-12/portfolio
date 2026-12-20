export const routeBreadcrumbs = {
  "/services": [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ],
  "/services/shopify-development": [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Shopify Development", path: "/services/shopify-development" },
  ],
  "/services/shopify-product-configurators": [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    {
      name: "Product Configurators",
      path: "/services/shopify-product-configurators",
    },
  ],
  "/services/react-development": [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "React Development", path: "/services/react-development" },
  ],
  "/projects": [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ],
  "/projects/mirror-configurator": [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    {
      name: "Spiegelmax Mirror Configurator",
      path: "/projects/mirror-configurator",
    },
  ],
  "/projects/import-pilot": [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "import-pilot", path: "/projects/import-pilot" },
  ],
  "/projects/mini-rte": [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "mini-rte", path: "/projects/mini-rte" },
  ],
  "/projects/curricula": [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Curricula", path: "/projects/curricula" },
  ],
  "/projects/brief-forge": [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Brief Forge", path: "/projects/brief-forge" },
  ],
  "/projects/page-pulse": [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Page Pulse", path: "/projects/page-pulse" },
  ],
  "/case-study": [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-study" },
  ],
  "/case-study/spiegelmax": [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-study" },
    { name: "Spiegelmax", path: "/case-study/spiegelmax" },
  ],
  "/case-study/curricula": [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-study" },
    { name: "Curricula", path: "/case-study/curricula" },
  ],
};

export function toBreadcrumbList(siteUrl, items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${siteUrl}/` : `${siteUrl}${item.path}`,
    })),
  };
}
