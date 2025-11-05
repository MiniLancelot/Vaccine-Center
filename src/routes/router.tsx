import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { paths } from "./paths";
import MainLayout from "@/components/layouts/MainLayout";
import Home from "@/components/pages/home/Home";
import VaccineLibrary from "@/components/pages/VaccineLibrary";
import VaccineDetail from "@/components/pages/VaccineDetail";
import Chat from "@/components/pages/Chat";
import Booking from "@/components/pages/Booking";

const router = createBrowserRouter([
  {
    path: paths.root,
    element: <MainLayout />,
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
        element: <Booking />,
      },
    ]
  },
]);

export const Router = () => {
  return <RouterProvider router={router} />;
};