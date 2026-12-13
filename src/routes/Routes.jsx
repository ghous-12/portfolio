import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "../hoc/Layout.jsx";
import { CaseStudyPage } from "../components/modules/pages/CaseStudyPage.jsx";
import { HomePage } from "../components/modules/pages/HomePage.jsx";
import { ProjectDetailsPage } from "../components/modules/pages/ProjectDetailsPage.jsx";
import { ProjectsPage } from "../components/modules/pages/ProjectsPage.jsx";
import { ProductConfiguratorDevelopmentPage } from "../components/modules/pages/ProductConfiguratorDevelopmentPage.jsx";
import { ReactDevelopmentPage } from "../components/modules/pages/ReactDevelopmentPage.jsx";
import { ServicesPage } from "../components/modules/pages/ServicesPage.jsx";
import { ShopifyDevelopmentPage } from "../components/modules/pages/ShopifyDevelopmentPage.jsx";
import { NotFoundPage } from "../components/modules/pages/NotFoundPage.jsx";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="case-study" element={<CaseStudyPage />} />
          <Route path="services">
            <Route index element={<ServicesPage />} />
            <Route path="shopify-development" element={<ShopifyDevelopmentPage />} />
            <Route
              path="shopify-product-configurators"
              element={<ProductConfiguratorDevelopmentPage />}
            />
            <Route path="react-development" element={<ReactDevelopmentPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
