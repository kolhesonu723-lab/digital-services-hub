import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleScroll = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card border-b border-border shadow-card"
          : "bg-card/90 backdrop-blur-md border-b border-border/40"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleScroll("#home")}
          className="flex items-center gap-2 transition-smooth hover:opacity-80"
          data-ocid="header.logo_link"
          aria-label="Nexus Creative home"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-display font-bold text-sm">
              N
            </span>
          </div>
          <span className="font-display font-semibold text-foreground text-lg tracking-tight">
            Nexus Creative
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => handleScroll(link.href)}
              className="px-4 py-2 text-sm font-body text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted"
              data-ocid={`header.nav_${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </button>
          ))}
          <Button
            size="sm"
            className="ml-3"
            onClick={() => handleScroll("#contact")}
            data-ocid="header.contact_button"
          >
            Get in Touch
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          data-ocid="header.mobile_menu_toggle"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden bg-card border-t border-border px-4 pb-4 animate-slide-up"
          data-ocid="header.mobile_menu"
        >
          <nav className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleScroll(link.href)}
                className="text-left px-3 py-2.5 text-sm font-body text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted"
                data-ocid={`header.mobile_nav_${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </button>
            ))}
            <Button
              className="mt-2 w-full"
              onClick={() => handleScroll("#contact")}
              data-ocid="header.mobile_contact_button"
            >
              Get in Touch
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
