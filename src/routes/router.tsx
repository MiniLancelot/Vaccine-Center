import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { paths } from "./paths";
import MainLayout from "@/components/Layouts/MainLayout";
import Home from "@/components/pages/home/Home";
import VaccineLibrary from "@/components/pages/VaccineLibrary";
import VaccineDetail from "@/components/pages/VaccineDetail";
import Chat from "@/components/pages/Chat";
import Booking from "@/components/pages/Booking";
import ProtectedRoute from "@/components/app/auth/ProtectedRoute";
import PersistLogin from "@/components/app/auth/PersistLogin";

const router = createBrowserRouter([
  {
    path: paths.root,
    element: (
      <PersistLogin>
        <MainLayout />
      </PersistLogin>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: paths.vaccineCenter,
        element: <VaccineLibrary />,
        // loader: vaccineLoader,
      },
      {
        path: paths.vaccineDetail,
        element: <VaccineDetail />,
        // loader: vaccineLoader,
      },
      {
        path: paths.chat,
        element: <Chat />,
      },
      {
        path: paths.booking,
        element: (
          <ProtectedRoute>
            <Booking />
          </ProtectedRoute>
        ),
      },
    ]
  },
]);

export const Router = () => {
  return <RouterProvider router={router} />;
};