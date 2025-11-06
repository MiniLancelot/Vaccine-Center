import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useLogout } from "@/hooks/auth/useLogout";
import { useState } from "react";
import { createPortal } from "react-dom";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LogoutModal = ({ isOpen, onClose }: LogoutModalProps) => {
  const { logout } = useLogout();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!isOpen) return null;

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    setIsLoggingOut(false);
    onClose();
  };

  const modalContent = (
    <div className="fixed inset-0 z-9999 flex items-center justify-center">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className={cn(
          "relative w-full max-w-md mx-4",
          "bg-white rounded-xl p-6",
          "shadow-2xl z-10"
        )}
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Confirm Logout
          </h2>
          <p className="text-gray-600 mb-6">
            Are you sure you want to log out? You'll need to log in again to access your account.
          </p>

          <div className="flex gap-4">
            <button
              className={cn(
                "flex-1 py-3 px-4 rounded-lg",
                "border border-gray-300 text-gray-700",
                "hover:bg-gray-50 transition-colors",
                isLoggingOut && "opacity-50 cursor-not-allowed"
              )}
              onClick={onClose}
              disabled={isLoggingOut}
            >
              Cancel
            </button>
            <button
              className={cn(
                "flex-1 py-3 px-4 rounded-lg",
                "bg-red-600 text-white",
                "hover:bg-red-700 transition-colors",
                isLoggingOut && "opacity-50 cursor-not-allowed"
              )}
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? "Logging Out..." : "Log Out"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default LogoutModal;