import { create } from 'zustand';

type AuthModalStore = {
  isLoginModalOpen: boolean;
  isRegisterModalOpen: boolean;
  isForgotPasswordModalOpen: boolean;
  isVerificationModalOpen: boolean;
  isLogoutModalOpen: boolean;
  loginFormResetKey: number;
  registerFormResetKey: number;
  forgotPasswordFormResetKey: number;
  verificationFormResetKey: number;
  pendingUserEmail: string | null;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  openRegisterModal: () => void;
  closeRegisterModal: () => void;
  openForgotPasswordModal: () => void;
  closeForgotPasswordModal: () => void;
  openVerificationModal: (email: string) => void;
  closeVerificationModal: () => void;
  openLogoutModal: () => void;
  closeLogoutModal: () => void;
  switchToRegister: () => void;
  switchToLogin: () => void;
  switchToForgotPassword: () => void;
  switchToVerification: (email: string) => void;
  closeLoginModalAndClear: () => void;
  closeRegisterModalAndClear: () => void;
  closeForgotPasswordModalAndClear: () => void;
  closeVerificationModalAndClear: () => void;
};

export const useAuthModalStore = create<AuthModalStore>((set) => ({
  isLoginModalOpen: false,
  isRegisterModalOpen: false,
  isForgotPasswordModalOpen: false,
  isVerificationModalOpen: false,
  isLogoutModalOpen: false,
  loginFormResetKey: 0,
  registerFormResetKey: 0,
  forgotPasswordFormResetKey: 0,
  verificationFormResetKey: 0,
  pendingUserEmail: null,
  openLoginModal: () => set({ isLoginModalOpen: true }),
  closeLoginModal: () => set({ isLoginModalOpen: false }),
  openRegisterModal: () => set({ isRegisterModalOpen: true }),
  closeRegisterModal: () => set({ isRegisterModalOpen: false }),
  openForgotPasswordModal: () => set({ isForgotPasswordModalOpen: true }),
  closeForgotPasswordModal: () => set({ isForgotPasswordModalOpen: false }),
  openVerificationModal: (email: string) => set({ isVerificationModalOpen: true, pendingUserEmail: email }),
  closeVerificationModal: () => set({ isVerificationModalOpen: false, pendingUserEmail: null }),
  openLogoutModal: () => set({ isLogoutModalOpen: true }),
  closeLogoutModal: () => set({ isLogoutModalOpen: false }),
  switchToRegister: () => set((state) => ({ 
    isLoginModalOpen: false, 
    isRegisterModalOpen: true,
    loginFormResetKey: state.loginFormResetKey + 1 
  })),
  switchToLogin: () => set((state) => ({ 
    isRegisterModalOpen: false, 
    isForgotPasswordModalOpen: false,
    isVerificationModalOpen: false,
    isLoginModalOpen: true,
    registerFormResetKey: state.registerFormResetKey + 1,
    forgotPasswordFormResetKey: state.forgotPasswordFormResetKey + 1,
    verificationFormResetKey: state.verificationFormResetKey + 1
  })),
  switchToForgotPassword: () => set((state) => ({ 
    isLoginModalOpen: false, 
    isForgotPasswordModalOpen: true,
    loginFormResetKey: state.loginFormResetKey + 1 
  })),
  switchToVerification: (email: string) => set((state) => ({
    isRegisterModalOpen: false,
    isVerificationModalOpen: true,
    pendingUserEmail: email,
    registerFormResetKey: state.registerFormResetKey + 1
  })),
  closeLoginModalAndClear: () => set((state) => ({ 
    isLoginModalOpen: false, 
    loginFormResetKey: state.loginFormResetKey + 1 
  })),
  closeRegisterModalAndClear: () => set((state) => ({ 
    isRegisterModalOpen: false, 
    registerFormResetKey: state.registerFormResetKey + 1 
  })),
  closeForgotPasswordModalAndClear: () => set((state) => ({ 
    isForgotPasswordModalOpen: false, 
    forgotPasswordFormResetKey: state.forgotPasswordFormResetKey + 1 
  })),
  closeVerificationModalAndClear: () => set((state) => ({
    isVerificationModalOpen: false,
    pendingUserEmail: null,
    verificationFormResetKey: state.verificationFormResetKey + 1
  })),
}));