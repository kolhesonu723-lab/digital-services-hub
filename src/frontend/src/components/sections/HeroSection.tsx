import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] bg-background flex items-center overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left — Copy */}
        <div className="animate-slide-up">
          <Badge
            variant="secondary"
            className="mb-5 gap-1.5 text-xs font-body tracking-wide"
          >
            <Sparkles size={12} className="text-accent" />
            Digital Services Agency
          </Badge>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-foreground mb-6">
            Building brands that{" "}
            <span className="gradient-accent">drive growth</span> and inspire.
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
            We partner with ambitious teams to create defining digital
            experiences — from strategic marketing to stunning visual
            identities.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              className="gap-2 font-display font-semibold"
              onClick={() => scrollTo("contact")}
              data-ocid="hero.contact_cta_button"
            >
              Start Your Project
              <ArrowRight size={16} />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="font-display font-semibold"
              onClick={() => scrollTo("services")}
              data-ocid="hero.services_cta_button"
            >
              View Our Services
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-10 flex gap-8 border-t border-border pt-8">
            {[
              { value: "200+", label: "Projects Delivered" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "5+", label: "Years of Experience" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display font-bold text-2xl text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Hero image */}
        <div className="relative animate-fade-in lg:flex justify-end hidden">
          <div className="relative w-full max-w-lg">
            <div className="rounded-2xl overflow-hidden surface-elevated border border-border/50">
              <img
                src="/assets/generated/hero-digital-services.dim_1200x700.jpg"
                alt="Digital services illustration showing connected design and marketing concepts"
                className="w-full h-auto object-cover"
                width={600}
                height={350}
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-xl px-4 py-3 surface-elevated animate-slide-up">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">✓</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground font-display">
                    New client onboarded
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Brand strategy package
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
