import { type ReactNode, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

const AuthModal = ({ isOpen, onClose, children, className }: AuthModalProps) => {
  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ backgroundColor: "rgba(0,0,0,0)" }}
          animate={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          exit={{ backgroundColor: "rgba(0,0,0,0)" }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.25, 1] }}
          className={cn(
            "modal-overlay",
            "flex justify-center items-center fixed",
            "z-50 inset-0",
            "bg-black/50",
            "p-4 sm:p-4 md:p-8"
          )}
          onClick={onClose}
        >
          <motion.div
            initial={{ scaleY: 0.5, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0.5, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.25, 1] }}
            className={cn(
              "modal-content",
              "w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl",
              "max-h-[95vh] sm:max-h-[90vh]",
              className
            )}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;