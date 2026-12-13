import { createBrowserRouter } from "react-router-dom";
import { LandingPage } from "../features/landing/LandingPage";
import { ComingSoon } from "./ComingSoon";

/**
 * Routes follow the Restock Engineering Handbook §5 (Frontend design).
 * Only `/` is implemented for now; the rest are placeholders for the
 * upcoming app modules.
 */
export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/login", element: <ComingSoon title="Log in" /> },
  { path: "/products", element: <ComingSoon title="Products" /> },
  { path: "/products/:id", element: <ComingSoon title="Product detail" /> },
  { path: "/inventory", element: <ComingSoon title="Inventory" /> },
  { path: "/purchase-orders", element: <ComingSoon title="Purchase orders" /> },
  { path: "/sales", element: <ComingSoon title="Sales" /> },
  { path: "/sales/new", element: <ComingSoon title="New sale" /> },
  { path: "/reorder", element: <ComingSoon title="Reorder suggestions" /> },
  { path: "/reports", element: <ComingSoon title="Reports" /> },
  { path: "/settings", element: <ComingSoon title="Settings" /> },
  { path: "*", element: <ComingSoon title="Page not found" /> },
]);
