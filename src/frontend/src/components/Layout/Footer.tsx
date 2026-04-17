import { Instagram, Linkedin, Twitter } from "lucide-react";

const FOOTER_SERVICES = [
  "Digital Marketing",
  "Web Design",
  "Personal Counseling",
  "Graphic Design",
  "Logo Making",
];

const SOCIAL = [
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com", label: "X (Twitter)" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border" aria-label="Site footer">
      {/* Main footer content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">
                N
              </span>
            </div>
            <span className="font-display font-semibold text-foreground text-lg tracking-tight">
              Nexus Creative
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-5">
            We craft compelling digital experiences — from marketing strategy to
            visual identity — that help your brand grow and connect with the
            right audience.
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wider">
            Services
          </h3>
          <ul className="space-y-2">
            {FOOTER_SERVICES.map((service) => (
              <li key={service}>
                <button
                  type="button"
                  onClick={() => scrollTo("services")}
                  className="text-sm text-muted-foreground hover:text-foreground transition-smooth text-left"
                >
                  {service}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wider">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>hello@nexuscreative.agency</li>
            <li>+1 (555) 234-5678</li>
            <li className="leading-snug">
              123 Innovation Drive
              <br />
              San Francisco, CA 94107
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {year} Nexus Creative. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
