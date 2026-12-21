import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { NAV_ITEMS } from "@/lib/navigation";
import { NotFoundPage, PlaceholderPage } from "@/pages/PlaceholderPage";
import "./index.css";

const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const TutorPage = lazy(() => import("@/pages/TutorPage"));
const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      ...NAV_ITEMS.map(({ path, ...page }) => ({ path, element: path === "/" ? <Suspense fallback={null}><DashboardPage /></Suspense> : path === "/tutor" ? <Suspense fallback={null}><TutorPage /></Suspense> : <PlaceholderPage key={path} {...page} /> })),
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
