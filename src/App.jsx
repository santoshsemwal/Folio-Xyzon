import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import PortfolioPreview from "./Pages/PortfolioPreview";
import Signup from "./Pages/Signup";
import PortfolioBuilder from "./Pages/PortfolioBuilder";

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
    path: "/portfolio/:id",       // ✅ fixed — lowercase, matches navigate()
    element: <PortfolioPreview />,
  },
  {
    path: "/signup",              // ✅ fixed — lowercase
    element: <Signup />,
  },
  {
    path: "/PortfolioBuilder",             // ✅ fixed — no :id needed here
    element: <PortfolioBuilder />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}