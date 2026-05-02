import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import "./styles/main.css";

/* Layout */
import Layout from "./components/Layout";

/* Pages */
import Home from "./pages/Home";
import Team from "./pages/Team";
import MemberProfile from "./pages/MemberProfile";
import About from "./pages/About";
import Login from "./pages/Login";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardOverview from "./pages/DashboardOverview";
import DashboardTeam from "./pages/DashboardTeam";
import DashboardSettings from "./pages/DashboardSettings";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import ErrorPage from "./pages/ErrorPage";

/* Auth loaders */
import { requireAuth, requireAdmin } from "./auth";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      /* Index */
      { index: true, element: <Home /> },

      /* Normal routes */
      { path: "about", element: <About /> },
      { path: "team", element: <Team /> },
      { path: "team/:memberId", element: <MemberProfile /> },

      /* Auth */
      { path: "login", element: <Login /> },
      { path: "unauthorized", element: <Unauthorized /> },

      /* Protected dashboard */
      {
        path: "dashboard",
        loader: requireAuth,
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardOverview /> },
          { path: "team", element: <DashboardTeam /> },
          {
            path: "settings",
            loader: requireAdmin,
            element: <DashboardSettings />,
          },
        ],
      },

      /* 404 */
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);