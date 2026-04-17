import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ServiceItem } from "@/types";
import {
  ArrowRight,
  Heart,
  Megaphone,
  Monitor,
  Palette,
  Pen,
} from "lucide-react";
import type { ComponentType } from "react";

const SERVICES: ServiceItem[] = [
  {
    id: "digitalMarketing",
    title: "Digital Marketing",
    description:
      "Grow your audience and drive measurable results with data-driven strategies.",
    icon: "Megaphone",
    details:
      "SEO, PPC, social media campaigns, email marketing, and analytics reporting tailored to your growth goals.",
  },
  {
    id: "webDesign",
    title: "Web Design & Development",
    description:
      "Create intuitive, engaging websites and apps that captivate and convert.",
    icon: "Monitor",
    details:
      "Responsive design, performance optimization, CMS integration, and custom web applications.",
  },
  {
    id: "personalCounseling",
    title: "Personal Counseling",
    description:
      "Navigate challenges with confidence through one-on-one strategic guidance.",
    icon: "Heart",
    details:
      "Career transitions, leadership coaching, stress management, and personal development sessions.",
  },
  {
    id: "graphicDesign",
    title: "Graphic Design",
    description:
      "Transform ideas into compelling visual stories through elegant, purposeful design.",
    icon: "Palette",
    details:
      "Brand collateral, marketing materials, social media visuals, and print design.",
  },
  {
    id: "logoMaking",
    title: "Logo & Identity Design",
    description:
      "Craft a distinct and memorable visual brand identity that connects with your audience.",
    icon: "Pen",
    details:
      "Logo design, brand guidelines, color palettes, typography systems, and identity packages.",
  },
];

const ICON_MAP: Record<
  string,
  ComponentType<{ size?: number; className?: string }>
> = {
  Megaphone,
  Monitor,
  Heart,
  Palette,
  Pen,
};

function ServiceCard({
  service,
  index,
}: { service: ServiceItem; index: number }) {
  const Icon = ICON_MAP[service.icon];

  return (
    <div
      className="bg-card border border-border rounded-xl p-6 surface-elevated hover:shadow-elevated transition-smooth group cursor-default"
      data-ocid={`services.card.${index + 1}`}
    >
      <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-smooth">
        {Icon && <Icon size={20} className="text-primary" />}
      </div>
      <h3 className="font-display font-semibold text-foreground text-lg mb-2 leading-snug">
        {service.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
        {service.description}
      </p>
      <p className="text-xs text-muted-foreground/80 leading-relaxed border-t border-border pt-4">
        {service.details}
      </p>
    </div>
  );
}

export function ServicesSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="bg-muted/30 py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="max-w-xl mb-12">
          <Badge
            variant="secondary"
            className="mb-4 text-xs tracking-wide font-body"
          >
            What We Do
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4 leading-tight">
            Services built for{" "}
            <span className="gradient-accent">modern brands</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From strategy to execution, we offer a full suite of creative and
            digital services to help your brand thrive in today's competitive
            landscape.
          </p>
        </div>

        {/* Services grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="services.list"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button
            size="lg"
            variant="outline"
            className="gap-2 font-display font-semibold"
            onClick={() => scrollTo("contact")}
            data-ocid="services.contact_cta_button"
          >
            Discuss Your Project
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
