import { useState } from "react";
import { Briefcase, Menu as MenuIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";


const MenuLinks = [
  { item: "Home", links: "/home" },
  { item: "For Candidates", links: "/candidate" },
  { item: "For Recruiters", links: "/recruiters" },
];

export default function Navbar({ setIsLoggedIn }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear both the user payload and the logged-in flag
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    // notify app state and update parent
    window.dispatchEvent(new Event("userChanged"));
    navigate('/');
    setIsLoggedIn(false);
  };

  return (
    <nav className="fixed glass-effect top-0 left-0 right-0 z-50 border-b border-shadow-sm border-white/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 lg:ps-10 ps-3">
            <div className="p-2 rounded-xl bg-primary/10 group hover:bg-primary/20 transition-colors transition-smooth">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <span className="text-2xl font-bold text-gradient font-Agbalumo ps-2 tracking-[0.5px]">
              Smart Employment Hub
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {MenuLinks.map((menu, index) => (
              <Link
                key={index}
                to={menu.links}
                className="nav-link transition-colors tracking-widest"
              >
                {menu.item}
              </Link>
            ))}
          </div>

          {/* CTA Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-3 pe-8">
            <button
              onClick={handleLogout}
              className="px-4 py-2 btn transition-colors transition-opacity "
            >
              Logout
            </button>
            <button
              onClick={() => alert("Get Started clicked!")}
              className="px-4 py-2 border border-border text-sm font-medium text-background rounded-xl gradient-primary transition-colors "
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="btn md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {MenuLinks.map((m, index) => (
              <Link
                key={index}
                to={m.links}
                className="tagesschrift-regular nav-link block py-2 text-sm font-medium text-muted-foreground tracking-widest"
              >
                {m.item}
              </Link>
            ))}

            <div className="pt-2 space-y-2 px-2">
              <button
                onClick={handleLogout}
                className="w-full btn transition-colors "
              >
                Logout
              </button>
              <button
                onClick={() => alert("Get Started clicked!")}
                className="w-full px-4 py-2 text-sm font-medium text-background rounded-md bg-primary hover:bg-background hover:text-primary transition-opacity"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
