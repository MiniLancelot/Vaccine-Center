import { Outlet } from "react-router-dom";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import { useActiveRoute } from "@/hooks/useActiveRoute";
import "@/index.css";

const MainLayout = () => {
  useActiveRoute();

  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
