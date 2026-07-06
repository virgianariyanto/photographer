"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const navBackground = !isHome || scrolled
    ? "bg-background/95 backdrop-blur-sm border-b border-primary/10 py-4"
    : "bg-transparent py-6";

  const textColor = !isHome || scrolled
    ? "text-primary border-primary"
    : "text-white mix-blend-difference border-white";

  const linkHoverColor = !isHome || scrolled
    ? "hover:text-primary/70"
    : "hover:text-primary-fixed";

  const activeBorder = (path: string) => {
    return pathname === path ? "border-b pb-1" : "";
  };

  return (
    <nav className={`${isHome ? "fixed top-0" : "sticky top-0"} left-0 w-full z-50 transition-all duration-300 ${navBackground}`}>
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-full">
        {/* Brand */}
        <Link
          href="/"
          className={`font-headline-md text-headline-md tracking-tight transition-colors duration-300 ${textColor}`}
        >
          Przemysław Kruk
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-gutter">
          <Link
            href="/work"
            className={`font-label-caps text-label-caps transition-colors duration-300 ${textColor} ${linkHoverColor} ${activeBorder("/work")}`}
          >
            Work
          </Link>
          <Link
            href="/about"
            className={`font-label-caps text-label-caps transition-colors duration-300 ${textColor} ${linkHoverColor} ${activeBorder("/about")}`}
          >
            About
          </Link>
          <Link
            href="/#contact"
            className={`font-label-caps text-label-caps transition-colors duration-300 ${textColor} ${linkHoverColor}`}
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden focus:outline-none transition-colors duration-300 ${textColor}`}
        >
          <span className="material-symbols-outlined">{mobileMenuOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-primary/10 flex flex-col items-center py-6 gap-6 transition-all">
          <Link
            href="/work"
            onClick={() => setMobileMenuOpen(false)}
            className="font-label-caps text-label-caps text-primary hover:text-primary/70"
          >
            Work
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="font-label-caps text-label-caps text-primary hover:text-primary/70"
          >
            About
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="font-label-caps text-label-caps text-primary hover:text-primary/70"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
