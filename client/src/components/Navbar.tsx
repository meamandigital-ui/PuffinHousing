import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "glass-nav py-3 shadow-md" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-display font-bold text-xl shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
              P
            </div>
            <span className={`font-display font-bold text-2xl tracking-tight ${scrolled ? "text-foreground" : "text-foreground"}`}>
              Puffin<span className="text-primary">Housing</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}>
                {link.label}
              </Link>
            ))}
            <a href="tel:+919876543210">
              <Button size="sm" className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40">
                <Phone className="w-4 h-4 mr-2" />
                Talk to Expert
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-foreground p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-xl animate-in slide-in-from-top-5">
          <div className="px-4 py-6 space-y-4 flex flex-col">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`text-lg font-medium py-2 px-4 rounded-lg ${location === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`} onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Button className="w-full mt-4">Talk to Expert</Button>
          </div>
        </div>
      )}
    </nav>
  );
}
