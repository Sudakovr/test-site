import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { CaseDetail } from "./pages/CaseDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/case/:id",
    element: <CaseDetail />,
  },
]);
