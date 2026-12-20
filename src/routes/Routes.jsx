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
const CaseStudiesPage = lazy(() =>
  import("../components/modules/pages/CaseStudiesPage.jsx").then((module) => ({
    default: module.CaseStudiesPage,
  })),
);
const SpiegelmaxCaseStudyPage = lazy(() =>
  import("../components/modules/pages/SpiegelmaxCaseStudyPage.jsx").then(
    (module) => ({
      default: module.SpiegelmaxCaseStudyPage,
    }),
  ),
);
const CurriculaCaseStudyPage = lazy(() =>
  import("../components/modules/pages/CurriculaCaseStudyPage.jsx").then(
    (module) => ({
      default: module.CurriculaCaseStudyPage,
    }),
  ),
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
          <Route path="case-study">
            <Route
              index
              element={
                <LazyRoute>
                  <CaseStudiesPage />
                </LazyRoute>
              }
            />
            <Route
              path="spiegelmax"
              element={
                <LazyRoute>
                  <SpiegelmaxCaseStudyPage />
                </LazyRoute>
              }
            />
            <Route
              path="curricula"
              element={
                <LazyRoute>
                  <CurriculaCaseStudyPage />
                </LazyRoute>
              }
            />
          </Route>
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
