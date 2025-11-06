import { Button } from "@/components/ui/button"
import { Menu, User, LogOut } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigationStore } from "@/store/navigationStore"
import { useAuthStore } from "@/store/authStore"
import { useAuthModalStore } from "@/store/authModalStore"

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false)
  const activeRoute = useNavigationStore((state) => state.activeRoute)
  const { isAuthenticated, user } = useAuthStore()
  const { openLoginModal, openRegisterModal, openLogoutModal } = useAuthModalStore()

  const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Cẩm nang", href: "/vaccine-center" },
  { label: "Đặt lịch", href: "/booking" },
  { label: "Hỗ trợ", href: "/chat" },
  ]

  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return activeRoute === "/"
    }
    return activeRoute.startsWith(href)
  }

  return (
    <nav className="bg-primary text-foreground sticky top-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-accent flex items-center gap-2 hover:opacity-80 transition">
          VAC Center
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-2 items-center">
          {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 cursor-pointer ${
              isActiveRoute(item.href)
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
            }`}
          >
            {item.label}
          </Link>
          ))}
        </div>

        <div className="hidden md:flex gap-3 items-center">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2 text-foreground">
                <User className="w-4 h-4" />
                <span className="text-sm">{user?.email}</span>
              </div>
              <Button
                onClick={openLogoutModal}
                variant="outline"
                className="border-foreground/30 text-foreground hover:bg-foreground/10 bg-transparent rounded-full flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={openLoginModal}
                variant="outline"
                className="border-foreground/30 text-foreground hover:bg-foreground/10 bg-transparent rounded-full"
              >
                Sign In
              </Button>
              <Button 
                onClick={openRegisterModal}
                className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary/95 p-4 space-y-4">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              to={item.href} 
              className={`block transition-colors duration-300 ${
                isActiveRoute(item.href)
                  ? "text-accent font-semibold"
                  : "hover:text-accent"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/20 space-y-2">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 text-foreground p-2">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user?.email}</span>
                </div>
                <Button
                  onClick={openLogoutModal}
                  variant="outline"
                  className="w-full border-foreground/30 text-foreground hover:bg-foreground/10 bg-transparent rounded-full flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={openLoginModal}
                  variant="outline"
                  className="w-full border-foreground/30 text-foreground hover:bg-foreground/10 bg-transparent rounded-full"
                >
                  Sign In
                </Button>
                <Button 
                  onClick={openRegisterModal}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
