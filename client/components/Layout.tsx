import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const DARK_HERO_ROUTES = new Set(["/products/set-crm", "/products/cxb"]);

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isDarkHero = DARK_HERO_ROUTES.has(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans text-foreground">
      <Navbar darkHero={isDarkHero} />
      <main className={`flex-grow ${isDarkHero ? "" : "pt-20"}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
