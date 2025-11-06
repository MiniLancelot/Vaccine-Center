

# **React Persistent Login Authentication - Instructions**

## **Overview**

This document demonstrates a complete authentication system with persistent login functionality using JWT tokens. The application provides role-based access control, automatic token refresh capabilities, and a comprehensive password reset flow.

## **Executive Summary**

This report outlines a comprehensive React JWT authentication system that implements modern security best practices. The system eliminates access token storage in localStorage, managing short-lived access tokens exclusively in volatile memory while using HttpOnly cookies for refresh token management. The implementation includes user registration, login, persistent authentication, role-based access control, automatic token refresh, and a complete forgot password workflow with email verification.

## **Features**

* **User Registration & Login**: Secure user authentication with TanStack Form validation
* **Persistent Login**: Users stay logged in across browser sessions via HttpOnly refresh token cookies and in-memory access token management
* **Role-Based Access Control**: Different user roles (User, Admin) with specific permissions and protected routes
* **Automatic Token Refresh**: Seamless token renewal without user intervention using Axios interceptors
* **Protected Routes**: Route protection based on authentication status and user roles
* **Forgot Password Flow**: Complete 3-step password reset with email verification
* **Modal-Based Authentication**: Login, Register, and Forgot Password in responsive modals
* **JWT Token Decoding**: Client-side JWT decoding for user information extraction
* **Form Validation**: Real-time validation using TanStack Form with field-level validation
* **Toast Notifications**: User feedback for authentication actions
* **Axios Interceptors**: Automatic handling of authentication headers and token refresh

## **Prerequisites**

* **Frontend Framework**: React 18+ with TypeScript
* **State Management**: Zustand for in-memory authentication state
* **Data Fetching**: TanStack Query (React Query) for API mutations and caching
* **HTTP Client**: Axios with custom interceptors for authentication
* **Form Management**: TanStack Form with field-level validation
* **Routing**: React Router v6 for protected routes and navigation
* **UI Components**: Motion (Framer Motion) for animations
* **Notifications**: React Toastify for user feedback
* **JWT**: jwt-decode library for client-side token parsing
* **Icons**: Lucide React and React Icons for UI elements

## **Backend Requirements**

This frontend application requires a corresponding backend REST API with the following endpoints:

### **Authentication Endpoints**
* `POST /auth/register` - User registration with email/password validation
* `POST /auth/login` - User login (returns access token in response body and refresh token as httpOnly cookie)
* `GET /auth/refresh` - Token refresh (uses refresh token from httpOnly cookie)
* `POST /auth/logout` - User logout (clears refresh token cookie)
* `GET /auth/me` - Get current user information (protected endpoint)

### **Password Reset Endpoints**
* `POST /auth/forgot-password/send-code` - Send verification code to email
* `POST /auth/forgot-password/verify-code` - Verify email verification code
* `POST /auth/forgot-password/reset` - Reset password with verification code

### **Protected Routes**
* All protected routes require Bearer token authentication with proper role-based access control

**Note**: The backend should handle CORS properly and set appropriate cookie configurations (HttpOnly, Secure, SameSite) for refresh tokens.

## **Authentication Flow**

### **1\. User Registration**

Code snippet

graph TD  
    A\[User fills registration form with email/password\] \--\> B\[Validate input client-side\]  
    B \--\> C  
    C \--\> D{Registration successful?}  
    D \--\>|Yes| E  
    D \--\>|No| F  
    E \--\> G

**Process**:

* User provides email and password with validation  
* Email: Valid email format validation  
* Password: 8-24 characters, must include uppercase, lowercase, number, and special character  
* Form validation provides real-time feedback  
* Successful registration redirects to login page

### **2\. User Login & Token Acquisition**

Code snippet

graph TD  
    A\[User enters email and password\] \--\> B  
    B \--\> C{Valid credentials?}  
    C \--\>|Yes| D  
    C \--\>|No| E  
    D \--\> F  
    D \--\> G  
    D \--\> H\[Update auth context\]  
    H \--\> I

**Process**:

* User submits email and password  
* Backend validates credentials  
* On success: receives access token (short-lived) in the response body, and the refresh token (long-lived, httpOnly cookie) is set by the backend in the response headers.1  
* Access token stored in in-memory state (e.g., Zustand store) for use in API calls.4  
* Auth context updated with user info, roles, and in-memory access token.

### **3\. Persistent Login Flow**

Code snippet

graph TD  
    A\[App starts/Page refresh\] \--\> B\[Check in-memory state for access token\]  
    B \--\> C{Valid access token found in memory?}  
    C \--\>|Yes| D\[Load token into auth context\]  
    C \--\>|No| E\[Attempt token refresh automatically\]  
    E \--\> F\[Call /refresh endpoint (browser sends httpOnly cookie)\]  
    F \--\> G{Refresh successful?}  
    G \--\>|Yes| H  
    G \--\>|No| I  
    H \--\> D  
    D \--\> J\[User is authenticated\]

**Process**:

* On app initialization or page refresh, PersistLogin component checks for existing authentication.4  
* Checks in-memory state for an existing access token.  
* If no valid access token exists in memory (which will be the case after a refresh or browser close), it attempts to refresh the token automatically.4  
* Calls the /refresh endpoint. The browser automatically includes the HttpOnly refresh token cookie in this request, as JavaScript cannot directly access or send it.4  
* If refresh fails, user is redirected to login.  
* If successful, the new access token is stored in the in-memory state, and the user remains authenticated across browser sessions via the refresh token.

### **4\. Protected Route Access**

Code snippet

graph TD  
    A\[User accesses protected route\] \--\> B{User authenticated (access token in memory)?}  
    B \--\>|No| C  
    B \--\>|Yes| D{User has required role?}  
    D \--\>|No| E  
    D \--\>|Yes| F\[Allow access to route\]

**Process**:

* RequireAuth component wraps protected routes.  
* Checks if user has a valid access token in the in-memory authentication state.  
* Verifies user has required role(s) for the route.  
* Redirects to login if not authenticated.  
* Redirects to unauthorized page if insufficient permissions.

### **5\. API Call Authentication**

Code snippet

graph TD  
    A\[Protected API call initiated\] \--\> B\[Get token from in-memory state\]  
    B \--\> C  
    C \--\> D  
    D \--\> E{Response status}  
    E \--\>|200-299| F  
    E \--\>|403 Forbidden / 401 Unauthorized| G  
    G \--\> H  
    H \--\> I{Refresh successful?}  
    I \--\>|Yes| J  
    I \--\>|No| K\[Clear in-memory state and redirect to login\]  
    J \--\> L  
    L \--\> F

**Process**:

* useAxiosPrivate hook provides configured axios instance.  
* Automatically retrieves the Bearer token from the in-memory authentication state and adds it to all requests.  
* Intercepts 403 (Forbidden) or 401 (Unauthorized) responses (indicating token expired).2  
* Automatically triggers a token refresh by calling the /refresh endpoint. The browser automatically sends the HttpOnly refresh token cookie.2  
* If refresh is successful, stores the new access token in the in-memory state and retries the original failed request.  
* If refresh fails, clears the in-memory authentication state and redirects to login.

### **6\. User Logout**

Code snippet

graph TD  
    A\[User clicks logout\] \--\> B\[Clear auth context from in-memory state\]  
    B \--\> C\[Call /logout endpoint\]  
    C \--\> D  
    D \--\> E

**Process**:

* Clears authentication state (access token, user info, roles) from in-memory state.3  
* Calls backend logout endpoint to invalidate refresh token and clear the HttpOnly refresh token cookie.5  
* User redirected to login page.

### **7. Forgot Password Flow**

```mermaid
graph TD
    A[User clicks "Forgot Password"] --> B[Open Forgot Password Modal]
    B --> C[Step 1: Enter Email]
    C --> D[Submit Email]
    D --> E[Send Verification Code API]
    E --> F{Code sent successfully?}
    F -->|Yes| G[Step 2: Enter Verification Code]
    F -->|No| H[Show Error Message]
    G --> I[Submit Verification Code]
    I --> J[Verify Code API]
    J --> K{Code valid?}
    K -->|Yes| L[Step 3: Set New Password]
    K -->|No| M[Show Error, Allow Resend]
    L --> N[Submit New Password]
    N --> O[Reset Password API]
    O --> P{Reset successful?}
    P -->|Yes| Q[Close Modal, Return to Login]
    P -->|No| R[Show Error Message]
    M --> G
```

**Process**:
* Three-step wizard interface with visual step indicators
* **Step 1**: User enters email address with validation
* **Step 2**: User enters 6-digit verification code with resend functionality (60-second countdown)
* **Step 3**: User sets new password with confirmation
* TanStack Form handles validation and submission for each step
* Modal state management through Zustand store
* Automatic progression through steps on successful API responses
* Toast notifications for success/error feedback

## **User Roles & Permissions**

The application supports two user roles with different access levels:

* **User**: Access to User page (should be Dashboard page)  
* **Admin**: Access to Admin page (should be somekind of Management page)

## **Key Components Explained**

### **AuthStore (Zustand)**

* **Location**: `src/features/auth/stores/authStore.ts`
* **Purpose**: Manages authentication state exclusively in memory using Zustand
* **State Properties**:
  - `user`: User object with username, email, role, and id
  - `accessToken`: JWT access token stored in volatile memory
  - `isAuthenticated`: Boolean authentication status
  - `isLoading`: Loading state for authentication operations
* **Actions**:
  - `login(user, accessToken)`: Sets user data and token after successful authentication
  - `logout()`: Clears all authentication state
  - `setLoading(loading)`: Manages loading states
  - `clearAuth()`: Complete state reset
* **Security**: No localStorage persistence - state resets on page refresh

### **PersistLogin Component**

* **Location**: `src/features/auth/components/PersistLogin.tsx`
* **Purpose**: Handles automatic authentication on app startup using refresh tokens
* **Functionality**:
  - Wraps the entire app to provide persistent login capability
  - On app load, attempts token refresh using HttpOnly cookies
  - Decodes JWT tokens to extract user information
  - Shows loading spinner during authentication verification
  - Gracefully handles failed refresh attempts
* **JWT Decoding**: Uses `jwt-decode` to extract user data from access tokens
* **State Management**: Updates Zustand store with refreshed authentication data

### **ProtectedRoute Component**

* **Location**: `src/features/auth/components/ProtectedRoute.tsx`
* **Purpose**: Basic authentication protection for routes
* **Functionality**:
  - Checks if user is authenticated before rendering children
  - Shows toast notification for unauthenticated access attempts
  - Redirects to home page if not authenticated
  - Prevents multiple toast notifications with ref-based flag

### **RoleBasedRoute Component**

* **Location**: `src/features/auth/components/RoleBasedRoute.tsx`
* **Purpose**: Advanced route protection with role-based access control
* **Props**:
  - `allowedRoles`: Array of roles permitted to access the route
  - `redirectTo`: Redirect destination for unauthorized users (default: "*")
* **Functionality**:
  - Validates user authentication status
  - Checks if user's role matches allowed roles
  - Provides granular access control for different user types

### **Authentication Modals**

#### **Login Modal**
* **Location**: `src/features/auth/components/Login.tsx`
* **Features**:
  - TanStack Form with email/password validation
  - JWT decoding for user data extraction
  - Integration with auth store for state management
  - Links to Register and Forgot Password modals

#### **Register Modal**
* **Location**: `src/features/auth/components/Register.tsx`
* **Features**:
  - Multi-field registration form with validation
  - Password confirmation matching
  - TanStack Form field-level validation
  - Animated UI with character illustrations

#### **Forgot Password Modal**
* **Location**: `src/features/auth/components/ForgetPassword.tsx`
* **Features**:
  - Three-step wizard interface with progress indicators
  - Email verification with resend functionality
  - Password reset with confirmation
  - TanStack Form validation for each step
  - Visual step progression with icons and status

### **Custom Hooks**

#### **useLogin Hook**
* **Location**: `src/features/auth/hooks/useLogin.ts`
* **Purpose**: Handles user login logic with JWT processing
* **Features**:
  - Manages loading state during login process
  - Decodes JWT tokens to extract user information
  - Updates Zustand auth store with user data and access token
  - Provides toast notifications for success/error states

#### **useLogout Hook**
* **Location**: `src/features/auth/hooks/useLogout.ts`
* **Purpose**: Manages user logout process
* **Features**:
  - Clears in-memory authentication state
  - Calls backend logout endpoint to invalidate refresh tokens
  - Handles HttpOnly cookie clearing on the backend
  - Provides user feedback through toast notifications

#### **useForgotPassword Hooks**
* **Location**: `src/features/auth/hooks/useForgotPassword.ts`
* **Purpose**: Manages the three-step password reset flow
* **Hooks Included**:
  - `useSendVerificationCode`: Sends email verification code
  - `useVerifyCode`: Validates verification code
  - `useResetPassword`: Resets password with verification code
* **Features**:
  - TanStack Query mutations for API calls
  - Toast notifications for user feedback
  - Error handling for each step of the process

### **API Layer**

#### **Authentication APIs**
* **Login API** (`src/features/auth/api/loginApi.ts`): User authentication
* **Register API** (`src/features/auth/api/registerApi.ts`): User registration
* **Refresh API** (`src/features/auth/api/refreshApi.ts`): Token refresh using HttpOnly cookies
* **Logout API** (`src/features/auth/api/logoutApi.ts`): Session termination
* **GetMe API** (`src/features/auth/api/getMeApi.ts`): Current user information

#### **Password Reset APIs**
* **Forgot Password API** (`src/features/auth/api/forgotPasswordApi.ts`):
  - `sendVerificationCodeApi`: Email verification code sending
  - `verifyCodeApi`: Code verification
  - `resetPasswordApi`: Password reset completion

### **Axios Integration**

#### **useAxiosPrivate Hook**
* **Purpose**: Provides axios instance with automatic authentication handling
* **Features**:
  - Automatically adds Bearer tokens from in-memory state to requests
  - Intercepts 401/403 responses to trigger token refresh
  - Retries failed requests after successful token refresh
  - Cleans up interceptors on component unmount
* **Security**: Retrieves tokens exclusively from Zustand store (no localStorage access)

## **Security Features**

1. **Access tokens stored exclusively in volatile memory** (Zustand store) to mitigate XSS attacks
2. **Refresh tokens stored as HttpOnly cookies** (XSS protection for long-term tokens)
3. **Secure cookie flag** ensures refresh tokens are only sent over HTTPS, preventing MITM attacks
4. **SameSite cookie attribute** (Lax or Strict) to protect against CSRF attacks
5. **Automatic token refresh** prevents unnecessary logouts and ensures short-lived access tokens
6. **Role-based access control** with granular permission checking
7. **Request/response interceptors** handle authentication transparently
8. **Input validation** using TanStack Form with field-level validation
9. **Backend-driven refresh token invalidation** on logout (HttpOnly cookies cannot be cleared by client-side JavaScript)
10. **JWT token decoding** for client-side user information extraction without API calls
11. **Protected route system** with multiple layers of authentication and authorization
12. **Toast notifications** for security-related user feedback
13. **Form validation** prevents invalid data submission and XSS attempts

## **Implementation Architecture**

### **State Management Pattern**
```typescript
// Zustand Store Structure
interface AuthState {
  user: User | null;           // User information
  accessToken: string | null;  // JWT access token (in-memory only)
  isAuthenticated: boolean;    // Authentication status
  isLoading: boolean;          // Loading state
  // Actions for state management
  login: (user: User, accessToken: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  clearAuth: () => void;
}
```

### **JWT Token Structure**
```typescript
interface JWTPayload {
  user_id: string;
  email: string;
  role: string;
  iss: string;      // Issuer
  sub: string;      // Subject
  exp: number;      // Expiration
  nbf: number;      // Not before
  iat: number;      // Issued at
}
```

### **Route Protection Hierarchy**
1. **PersistLogin**: App-level authentication check and token refresh
2. **ProtectedRoute**: Basic authentication requirement
3. **RoleBasedRoute**: Role-specific access control
4. **Component-level**: Additional permission checks within components


## **Frontend Implementation Details**

### **Technology Stack Integration**

#### **TanStack Form Integration**
* **Field-level validation**: Real-time validation with immediate user feedback
* **Form state management**: Automatic handling of form state, errors, and submission
* **Multi-step forms**: Forgot password wizard with step-by-step progression
* **Custom input components**: `TanStackFormInput` and `TanStackPasswordInput` for consistent validation

#### **TanStack Query (React Query) Integration**
* **Mutation hooks**: API calls with automatic loading states and error handling
* **Caching strategy**: Efficient data fetching and caching for user information
* **Background refetching**: Automatic token refresh without user intervention
* **Error boundaries**: Comprehensive error handling for API failures

#### **Motion (Framer Motion) Integration**
* **Modal animations**: Smooth entrance and exit animations for authentication modals
* **Page transitions**: Seamless navigation between authentication states
* **Loading states**: Animated feedback during authentication processes
* **Character animations**: Interactive character illustrations for user engagement

#### **React Router Integration**
* **Protected routing**: Route guards based on authentication and role status
* **Navigation management**: Automatic redirects based on authentication state
* **Deep linking**: Proper handling of direct URL access to protected routes
* **History management**: Clean navigation flow through authentication processes

### **Modal State Management**

#### **AuthModal Store (Zustand)**
* **Location**: `src/stores/authModalStore.ts`
* **Purpose**: Centralized modal state management for all authentication flows
* **State Properties**:
  - Modal visibility flags for Login, Register, and Forgot Password
  - Form reset keys for clearing forms between modal switches
  - Navigation functions for seamless modal transitions
* **Features**:
  - Prevents multiple modals from being open simultaneously
  - Maintains form state isolation between different authentication flows
  - Provides smooth transitions between different authentication modes

### **Error Handling Strategy**

#### **API Error Handling**
* **Toast notifications**: User-friendly error messages for API failures
* **Form validation errors**: Field-specific error display with TanStack Form
* **Network error handling**: Graceful degradation for network issues
* **Authentication errors**: Specific handling for 401/403 responses

#### **Loading State Management**
* **Global loading states**: App-level loading for authentication verification
* **Component-level loading**: Individual component loading states
* **Modal loading**: Loading indicators within authentication modals
* **Button loading states**: Disabled states during API calls

### **Responsive Design Implementation**

#### **Mobile-First Approach**
* **Responsive modals**: Adaptive modal sizing for different screen sizes
* **Touch-friendly interfaces**: Optimized for mobile interaction
* **Progressive enhancement**: Enhanced features for larger screens
* **Accessibility considerations**: Proper focus management and keyboard navigation ## **Usage Examples**

### **Basic Authentication Setup**

```typescript
// App.tsx - Basic setup with PersistLogin
import { PersistLogin } from '@/features/auth/components/PersistLogin';
import { AuthModal } from '@/components/Modals/AuthModal';

function App() {
  return (
    <PersistLogin>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <AdminPanel />
              </RoleBasedRoute>
            </ProtectedRoute>
          } />
        </Routes>
        <AuthModal />
      </Router>
    </PersistLogin>
  );
}
```

### **Using Authentication Hooks**

```typescript
// Login component example
import { useLogin } from '@/features/auth/hooks/useLogin';

const LoginForm = () => {
  const { performLogin, isLoading } = useLogin();
  
  const handleSubmit = async (credentials) => {
    await performLogin(credentials);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};
```

### **Protected API Calls**

```typescript
// Using authenticated axios instance
import { useAxiosPrivate } from '@/hooks/useAxiosPrivate';

const UserProfile = () => {
  const axiosPrivate = useAxiosPrivate();
  
  const fetchUserData = async () => {
    const response = await axiosPrivate.get('/api/user/profile');
    return response.data;
  };
  
  // TanStack Query integration
  const { data: userProfile } = useQuery({
    queryKey: ['userProfile'],
    queryFn: fetchUserData,
  });
};
```

## **Best Practices**

### **Security Best Practices**
1. **Never store access tokens in localStorage or sessionStorage**
2. **Always use HTTPS in production for cookie security**
3. **Implement proper CORS configuration on the backend**
4. **Use short-lived access tokens (15-30 minutes)**
5. **Implement refresh token rotation for enhanced security**
6. **Validate all user inputs on both client and server sides**
7. **Use CSP headers to prevent XSS attacks**

### **Development Best Practices**
1. **Use TypeScript for type safety across authentication flows**
2. **Implement proper error boundaries for authentication failures**
3. **Maintain consistent loading states across the application**
4. **Use proper accessibility features in authentication forms**
5. **Implement proper testing for authentication flows**
6. **Monitor authentication metrics and error rates**

### **User Experience Best Practices**
1. **Provide clear feedback for authentication states**
2. **Implement smooth transitions between authentication modes**
3. **Use progressive enhancement for mobile users**
4. **Provide helpful error messages for form validation**
5. **Implement proper loading states to prevent user confusion**

## **Advanced Security Considerations & Best Practices**

Beyond the core architectural changes, several advanced security considerations and best practices further enhance the robustness of a JWT-based authentication system.

* Refresh Token Rotation:  
  Implementing refresh token rotation significantly enhances security. Each time a refresh token is successfully used to issue a new access token, the backend should also issue a new refresh token and immediately invalidate the old one.1 This practice limits the window of opportunity for a stolen refresh token to be used by an attacker.  
* HTTPS for All Communications:  
  It is non-negotiable to serve the application exclusively over HTTPS in production environments. The Secure flag on HttpOnly cookies specifically requires HTTPS, and more broadly, all data transmitted between the client and server, including JWTs, must be encrypted in transit. This prevents Man-in-the-Middle (MITM) attacks.7  
* Content Security Policy (CSP):  
  While not the primary defense for token storage, implementing a strong Content Security Policy (CSP) remains a valuable defense-in-depth measure. A well-configured CSP can significantly mitigate XSS and other injection attacks by restricting the sources from which content (scripts, stylesheets, images, etc.) can be loaded and executed.8  
* Input Validation and Sanitization:  
  Rigorous client-side and server-side input validation and sanitization are fundamental to preventing a wide array of injection attacks, including XSS. By ensuring that all user-provided data is clean and conforms to expected formats, the risk of malicious scripts or data being introduced into the application, which could lead to token theft or other vulnerabilities, is minimized.1  
* Short-Lived Access Tokens and Robust Token Revocation:  
  Access tokens should be designed with very short expiration times, typically ranging from 15 to 30 minutes.1 This short lifespan minimizes the impact if an access token is compromised. Furthermore, a robust mechanism for immediate token revocation on the backend is crucial. This could involve blacklisting compromised tokens or implementing server-side session management.1  
* Avoid Sensitive Data in JWT Payload:  
  It is important to remember that JWTs are base64url encoded and signed, but they are not encrypted by default. This means that while their integrity can be verified, the information contained within the payload can be easily decoded and read by anyone who intercepts the token.11 Therefore, highly sensitive or confidential user data should never be placed directly into the JWT payload. Only include necessary, non-sensitive claims required for authorization decisions.11

## **Conclusion**

This comprehensive React authentication system represents a modern, secure approach to user authentication that prioritizes security without sacrificing user experience. The implementation successfully eliminates localStorage vulnerabilities while maintaining persistent login functionality through a sophisticated combination of in-memory access token management and HttpOnly refresh token cookies.

### **Key Achievements**

1. **Security Enhancement**: Eliminated XSS vulnerabilities associated with localStorage token storage
2. **User Experience**: Maintained seamless authentication flow with automatic token refresh
3. **Modern Architecture**: Leveraged cutting-edge React ecosystem tools (TanStack Form/Query, Zustand)
4. **Comprehensive Features**: Complete authentication suite including registration, login, logout, and password reset
5. **Role-Based Security**: Granular access control with multiple protection layers
6. **Developer Experience**: Type-safe implementation with clear separation of concerns

### **Technical Excellence**

The system demonstrates best practices in:
- **State Management**: Clean, predictable state management with Zustand
- **API Integration**: Robust error handling and automatic retry mechanisms
- **Form Management**: Real-time validation with excellent user feedback
- **Route Protection**: Multi-layered security with authentication and authorization checks
- **Code Organization**: Modular architecture with clear separation of API, hooks, and components

### **Security Posture**

The implementation addresses critical security concerns:
- **XSS Mitigation**: Access tokens never touch persistent storage
- **CSRF Protection**: HttpOnly cookies with proper SameSite configuration
- **Token Management**: Automatic refresh with graceful fallback handling
- **Input Validation**: Comprehensive client-side and server-side validation
- **Session Management**: Proper session termination and token invalidation

This authentication system serves as a robust foundation for modern React applications requiring secure, user-friendly authentication with enterprise-grade security features. The modular design ensures easy maintenance and extensibility while the comprehensive documentation facilitates team collaboration and future enhancements.

The transition from traditional localStorage-based authentication to this in-memory approach represents a significant security upgrade while preserving all desired functionality. Implementing these patterns diligently, alongside adherence to security best practices such as refresh token rotation and comprehensive input validation, ensures a authentication system that protects user data and maintains application integrity in today's threat landscape.

#### **Works cited**

1. JWT storage 101: How to keep your tokens secure \- WorkOS, accessed July 21, 2025, [https://workos.com/blog/secure-jwt-storage](https://workos.com/blog/secure-jwt-storage)  
2. Why Refresh Tokens Actually Matter: A Developer-Friendly Guide | by Hajagha Hasanli, accessed July 21, 2025, [https://medium.com/@hajaghahasanli/why-refresh-tokens-actually-matter-a-developer-friendly-guide-6b32cb267103](https://medium.com/@hajaghahasanli/why-refresh-tokens-actually-matter-a-developer-friendly-guide-6b32cb267103)  
3. Part 3/3: How to Implement Refresh Tokens through Http-Only Cookie in NestJS and React, accessed July 21, 2025, [https://dev.to/zenstok/part-33-how-to-implement-refresh-tokens-through-http-only-cookie-in-nestjs-and-react-265e](https://dev.to/zenstok/part-33-how-to-implement-refresh-tokens-through-http-only-cookie-in-nestjs-and-react-265e)  
4. How to Secure JWT in a Single-Page Application | by Nilanth | JavaScript in Plain English, accessed July 21, 2025, [https://javascript.plainenglish.io/how-to-secure-jwt-in-a-single-page-application-6a46e69fc393](https://javascript.plainenglish.io/how-to-secure-jwt-in-a-single-page-application-6a46e69fc393)  
5. Here's Why Storing JWT in Local Storage is a Disastrous Mistake \- Medium, accessed July 21, 2025, [https://medium.com/kanlanc/heres-why-storing-jwt-in-local-storage-is-a-great-mistake-df01dad90f9e](https://medium.com/kanlanc/heres-why-storing-jwt-in-local-storage-is-a-great-mistake-df01dad90f9e)  
6. React Native Login with JWT Auth Context \- YouTube, accessed July 21, 2025, [https://www.youtube.com/watch?v=9vydY9SDtAo](https://www.youtube.com/watch?v=9vydY9SDtAo)  
7. Secure JWT Storage: Best Practices \- Syncfusion, accessed July 21, 2025, [https://www.syncfusion.com/blogs/post/secure-jwt-storage-best-practices/amp](https://www.syncfusion.com/blogs/post/secure-jwt-storage-best-practices/amp)  
8. Is it safe to keep access token and refresh token in local storage? : r/react \- Reddit, accessed July 21, 2025, [https://www.reddit.com/r/react/comments/1jalct6/is\_it\_safe\_to\_keep\_access\_token\_and\_refresh\_token/](https://www.reddit.com/r/react/comments/1jalct6/is_it_safe_to_keep_access_token_and_refresh_token/)  
9. Is storing authentication tokens in local storage with a strong CSP safe?, accessed July 21, 2025, [https://security.stackexchange.com/questions/273846/is-storing-authentication-tokens-in-local-storage-with-a-strong-csp-safe](https://security.stackexchange.com/questions/273846/is-storing-authentication-tokens-in-local-storage-with-a-strong-csp-safe)  
10. React Authentication: How to Store JWT in a Cookie | by Ryan Chenkie \- Medium, accessed July 21, 2025, [https://medium.com/@ryanchenkie\_40935/react-authentication-how-to-store-jwt-in-a-cookie-346519310e81](https://medium.com/@ryanchenkie_40935/react-authentication-how-to-store-jwt-in-a-cookie-346519310e81)  
11. JWT authentication: Best practices and when to use it \- LogRocket Blog, accessed July 21, 2025, [https://blog.logrocket.com/jwt-authentication-best-practices/](https://blog.logrocket.com/jwt-authentication-best-practices/)