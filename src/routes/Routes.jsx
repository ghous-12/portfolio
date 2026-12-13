import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "../hoc/Layout.jsx";
import { HomePage } from "../components/modules/pages/HomePage.jsx";
import { NotFoundPage } from "../components/modules/pages/NotFoundPage.jsx";

const ProjectsPage = lazy(() =>
  import("../components/modules/pages/ProjectsPage.jsx").then((module) => ({
    default: module.ProjectsPage,
  })),
);
const ProjectDetailsPage = lazy(() =>
  import("../components/modules/pages/ProjectDetailsPage.jsx").then(
    (module) => ({
      default: module.ProjectDetailsPage,
    }),
  ),
);
const CaseStudyPage = lazy(() =>
  import("../components/modules/pages/CaseStudyPage.jsx").then((module) => ({
    default: module.CaseStudyPage,
  })),
);
const ServicesPage = lazy(() =>
  import("../components/modules/pages/ServicesPage.jsx").then((module) => ({
    default: module.ServicesPage,
  })),
);
const ShopifyDevelopmentPage = lazy(() =>
  import("../components/modules/pages/ShopifyDevelopmentPage.jsx").then(
    (module) => ({
      default: module.ShopifyDevelopmentPage,
    }),
  ),
);
const ProductConfiguratorDevelopmentPage = lazy(() =>
  import(
    "../components/modules/pages/ProductConfiguratorDevelopmentPage.jsx"
  ).then((module) => ({
    default: module.ProductConfiguratorDevelopmentPage,
  })),
);
const ReactDevelopmentPage = lazy(() =>
  import("../components/modules/pages/ReactDevelopmentPage.jsx").then(
    (module) => ({
      default: module.ReactDevelopmentPage,
    }),
  ),
);

function RouteFallback() {
  return <div aria-busy="true" className="route-fallback" />;
}

function LazyRoute({ children }) {
  return <Suspense fallback={<RouteFallback />}>{children}</Suspense>;
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="projects"
            element={
              <LazyRoute>
                <ProjectsPage />
              </LazyRoute>
            }
          />
          <Route
            path="projects/:projectId"
            element={
              <LazyRoute>
                <ProjectDetailsPage />
              </LazyRoute>
            }
          />
          <Route
            path="case-study"
            element={
              <LazyRoute>
                <CaseStudyPage />
              </LazyRoute>
            }
          />
          <Route path="services">
            <Route
              index
              element={
                <LazyRoute>
                  <ServicesPage />
                </LazyRoute>
              }
            />
            <Route
              path="shopify-development"
              element={
                <LazyRoute>
                  <ShopifyDevelopmentPage />
                </LazyRoute>
              }
            />
            <Route
              path="shopify-product-configurators"
              element={
                <LazyRoute>
                  <ProductConfiguratorDevelopmentPage />
                </LazyRoute>
              }
            />
            <Route
              path="react-development"
              element={
                <LazyRoute>
                  <ReactDevelopmentPage />
                </LazyRoute>
              }
            />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
