import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import PortfolioPreview from "./Pages/PortfolioPreview";
import Signup from "./Pages/Signup";
import PortfolioBuilder from "./Pages/PortfolioBuilder";
import Dashboard from "./Pages/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/portfolio/:id",       
    element: <PortfolioPreview />,
  },
  {
    path: "/signup",            
    element: <Signup />,
  },
  {
    path: "/PortfolioBuilder",           
    element: <PortfolioBuilder />,
  },
  {
    path:"/Dashboard",
    element:<Dashboard/>
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}