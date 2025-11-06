import { Outlet } from "react-router-dom";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import { useActiveRoute } from "@/hooks/useActiveRoute";
import { useAuthModalStore } from "@/store/authModalStore";
import AuthModal from "@/components/Modals/AuthModal";
import LogoutModal from "@/components/Modals/LogoutModal";
import Login from "@/components/app/auth/Login";
import Register from "@/components/app/auth/Register";
import "@/index.css";

const MainLayout = () => {
  useActiveRoute();
  
  const { 
    isLoginModalOpen, 
    isRegisterModalOpen,
    isLogoutModalOpen,
    closeLoginModal, 
    closeRegisterModal,
    closeLogoutModal
  } = useAuthModalStore();

  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      
      {/* Authentication Modals */}
      <AuthModal
        isOpen={isLoginModalOpen}
        onClose={closeLoginModal}
      >
        <Login />
      </AuthModal>
      
      <AuthModal
        isOpen={isRegisterModalOpen}
        onClose={closeRegisterModal}
      >
        <Register />
      </AuthModal>
      
      {/* Logout Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={closeLogoutModal}
      />
    </div>
  );
};

export default MainLayout;
