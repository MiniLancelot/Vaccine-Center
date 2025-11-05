import { Link } from "react-router-dom"

export default function Footer() {

  return (
    <footer className="bg-primary text-white">
      {/* Social media icons row */}


      {/* Logo and navigation section */}
      <div className="bg-primary border-t border-white/10 py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-accent mb-2">VaxHub</h2>
            <p className="text-white/60 text-sm">Professional Vaccine Center Platform</p>
          </div>

          <div className="flex justify-center gap-6 text-sm text-white/60 mb-8 flex-wrap">
            <Link to="#" className="hover:text-accent transition">
              Privacy Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link to="#" className="hover:text-accent transition">
              Terms of Service
            </Link>
            <span className="text-white/20">•</span>
            <Link to="#" className="hover:text-accent transition">
              About Us
            </Link>
            <span className="text-white/20">•</span>
            <Link to="#" className="hover:text-accent transition">
              Contact Us
            </Link>
            <span className="text-white/20">•</span>
            <Link to="#" className="hover:text-accent transition">
              Help Center
            </Link>
          </div>

          <div className="text-center text-xs text-white/40 space-y-2 border-t border-white/10 pt-8">
            <p>&copy; 2025 VAC Center. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
