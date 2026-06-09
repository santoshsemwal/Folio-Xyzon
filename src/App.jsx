import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import PortfolioPreview from "./Pages/PortfolioPreview";
import Signup from "./Pages/Signup";
import PortfolioBuilder from "./Pages/PortfolioBuilder";
import Dashboard from "./Pages/Dashboard";
import TemplateMarketplace from "./Pages/TemplateMarketPlace";
import ErrorPage from "./Pages/ErrorPage";
import SoftwareEngineerTemplate from "./Pages/templates/SoftwareEngineerTemplate";
import DataScientistTemplate from "./Pages/templates/DataScientistTemplate";
import UIDesignerTemplate from "./Pages/templates/UIDesignerTemplate";
import CyberSecurityTemplate from "./Pages/templates/CyberSecurityTemplate";
import StudentTemplate from "./Pages/templates/StudentTemplate";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorPage />
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <ErrorPage />
  },
  {
    path: "/portfolio/:id",       
    element: <PortfolioPreview />,
    errorElement: <ErrorPage />
  },
  {
    path: "/signup",            
    element: <Signup />,
    errorElement: <ErrorPage />
  },

  {
    path: "/PortfolioBuilder",           
    element: <PortfolioBuilder />,
    errorElement: <ErrorPage />
  },
  {
    path:"/dashboard",
    element:<Dashboard />,
    errorElement: <ErrorPage />
  },
  {
    path:"/Dashboard",
    element:<Dashboard />,
    errorElement: <ErrorPage />
  },
  { path: "/portfolio/:id/software-engineer", element: <SoftwareEngineerTemplate />, errorElement: <ErrorPage /> },
  { path: "/portfolio/:id/data-scientist",    element: <DataScientistTemplate />, errorElement: <ErrorPage /> },
  { path: "/portfolio/:id/ui-designer",       element: <UIDesignerTemplate />, errorElement: <ErrorPage /> },
  { path: "/portfolio/:id/cyber-security",    element: <CyberSecurityTemplate />, errorElement: <ErrorPage /> },
  { path: "/portfolio/:id/student",           element: <StudentTemplate />, errorElement: <ErrorPage /> },
  { path: "/portfolio/:id",               element: <PortfolioPreview />, errorElement: <ErrorPage /> },

  { path: "/templates/software-engineer", element: <SoftwareEngineerTemplate />, errorElement: <ErrorPage /> },
  { path: "/templates/data-scientist",    element: <DataScientistTemplate />, errorElement: <ErrorPage /> },
  { path: "/templates/ui-designer",       element: <UIDesignerTemplate />, errorElement: <ErrorPage /> },
  { path: "/templates/cyber-security",    element: <CyberSecurityTemplate />, errorElement: <ErrorPage /> },
  { path: "/templates/student",           element: <StudentTemplate />, errorElement: <ErrorPage /> },
  { path: "/templates",                   element: <TemplateMarketplace />, errorElement: <ErrorPage /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}