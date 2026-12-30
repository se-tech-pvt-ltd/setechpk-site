import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  darkHero?: boolean;
}

export function Navbar({ darkHero = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const useLightText = darkHero && !scrolled && !isOpen;

  const navLinks = [
    { name: "Products", href: "/products" },
    { name: "SetCRM", href: "/products/set-crm" },
    { name: "SetAI", href: "/products/set-ai" },
    { name: "Banking CRM", href: "/solutions/banking-crm" },
    { name: "Compare", href: "/compare/setcrm-vs-generic-crm" },
    { name: "Integrations", href: "/integrations" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? "glass py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container-width">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2" aria-label="SE TECH Home">
            <img
              src="/logo-128w.webp"
              srcSet="/logo-128w.webp 1x, /logo.webp 2x"
              alt="SE TECH Logo"
              width={128}
              height={40}
              decoding="async"
              className={`h-10 w-auto transition-all ${useLightText ? "brightness-0 invert" : ""}`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center lg:space-x-4 xl:space-x-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`whitespace-nowrap text-xs xl:text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary"
                      : useLightText
                        ? "text-slate-200 hover:text-white"
                        : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <a
              href="https://setconneq.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`whitespace-nowrap inline-flex items-center gap-1 text-xs xl:text-sm font-medium transition-colors ${
                useLightText
                  ? "text-orange-300 hover:text-orange-200"
                  : "text-primary hover:text-orange-700"
              }`}
            >
              SETCONNEQ <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Button className="hidden lg:flex rounded-full px-6" asChild>
              <Link to="/contact">
                Book a Demo <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <button
              type="button"
              className={`lg:hidden p-2 transition-colors ${
                useLightText ? "text-white" : "text-foreground"
              }`}
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b overflow-hidden"
          >
            <div className="container-width py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-lg font-medium transition-colors ${
                    location.pathname === link.href
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://setconneq.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-lg font-medium text-primary hover:text-orange-700 transition-colors"
              >
                SETCONNEQ Omnichannel <ExternalLink className="h-4 w-4" />
              </a>
              <Button className="w-full rounded-full mt-4" asChild>
                <Link to="/contact">Book a Demo</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
