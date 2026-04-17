import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ContactFormInput, ServiceInterest } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  ServiceInterest as BackendServiceInterest,
  createActor,
} from "../../backend";

const SERVICE_OPTIONS: { value: ServiceInterest; label: string }[] = [
  { value: "digitalMarketing", label: "Digital Marketing" },
  { value: "webDesign", label: "Web Design & Development" },
  { value: "personalCounseling", label: "Personal Counseling" },
  { value: "graphicDesign", label: "Graphic Design" },
  { value: "logoMaking", label: "Logo & Identity Design" },
  { value: "other", label: "Other / Not Sure Yet" },
];

const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: "hello@nexuscreative.agency" },
  { icon: Phone, label: "Phone", value: "+1 (555) 234-5678" },
  { icon: MapPin, label: "Location", value: "San Francisco, CA 94107" },
];

const EMPTY_FORM: ContactFormInput = {
  name: "",
  email: "",
  phone: "",
  serviceInterest: "other",
  message: "",
};

const SERVICE_INTEREST_MAP: Record<ServiceInterest, BackendServiceInterest> = {
  digitalMarketing: BackendServiceInterest.digitalMarketing,
  webDesign: BackendServiceInterest.webDesign,
  personalCounseling: BackendServiceInterest.personalCounseling,
  graphicDesign: BackendServiceInterest.graphicDesign,
  logoMaking: BackendServiceInterest.logoMaking,
  other: BackendServiceInterest.other,
};

export function ContactSection() {
  const { actor } = useActor(createActor);
  const [form, setForm] = useState<ContactFormInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormInput, string>> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      if (!actor) throw new Error("Backend not available. Please try again.");
      await actor.submitContactForm({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        serviceInterest: SERVICE_INTEREST_MAP[form.serviceInterest],
        message: form.message,
      });
      setSubmitted(true);
      setForm(EMPTY_FORM);
      toast.success("Message sent! We'll be in touch within 24 hours.");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to send. Please try again.";
      setSubmitError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const set = <K extends keyof ContactFormInput>(
    key: K,
    value: ContactFormInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="max-w-xl mb-12">
          <Badge
            variant="secondary"
            className="mb-4 text-xs tracking-wide font-body"
          >
            Get In Touch
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4 leading-tight">
            Ready to start your{" "}
            <span className="gradient-accent">next project?</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Tell us about your goals and we'll get back to you within 24 hours
            with a tailored proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div
                className="bg-card border border-border rounded-xl p-8 surface-elevated text-center"
                data-ocid="contact.success_state"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-2">
                  Message received!
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Thanks for reaching out. We'll review your inquiry and respond
                  within 24 hours.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  data-ocid="contact.send_another_button"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-card border border-border rounded-xl p-6 sm:p-8 surface-elevated space-y-5"
                data-ocid="contact.form"
              >
                {/* Row: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-name"
                      className="font-display text-sm"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      data-ocid="contact.name_input"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs text-destructive"
                        data-ocid="contact.name_field_error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-email"
                      className="font-display text-sm"
                    >
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="jane@company.com"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      data-ocid="contact.email_input"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="text-xs text-destructive"
                        data-ocid="contact.email_field_error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row: Phone + Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-phone"
                      className="font-display text-sm"
                    >
                      Phone{" "}
                      <span className="text-muted-foreground text-xs font-normal">
                        (optional)
                      </span>
                    </Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone ?? ""}
                      onChange={(e) => set("phone", e.target.value)}
                      data-ocid="contact.phone_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="service-interest"
                      className="font-display text-sm"
                    >
                      Service Interest
                    </Label>
                    <Select
                      value={form.serviceInterest}
                      onValueChange={(v) =>
                        set("serviceInterest", v as ServiceInterest)
                      }
                    >
                      <SelectTrigger
                        id="service-interest"
                        data-ocid="contact.service_select"
                      >
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-message"
                    className="font-display text-sm"
                  >
                    Your Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us about your project, goals, or any questions you have..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className="resize-none"
                    data-ocid="contact.message_textarea"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs text-destructive"
                      data-ocid="contact.message_field_error"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p
                    className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3"
                    data-ocid="contact.error_state"
                  >
                    {submitError}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2 font-display font-semibold"
                  disabled={submitting}
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Contact details sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-muted/40 rounded-xl p-6 border border-border space-y-5">
              <h3 className="font-display font-semibold text-foreground">
                Contact Details
              </h3>
              {CONTACT_DETAILS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm text-foreground font-medium">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary/5 border border-primary/15 rounded-xl p-6">
              <h4 className="font-display font-semibold text-foreground mb-2 text-sm">
                Response Time
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We typically respond to all inquiries within{" "}
                <strong className="text-foreground">24 business hours</strong>.
                For urgent matters, feel free to call us directly.
              </p>
            </div>

            <div className="bg-accent/8 border border-accent/20 rounded-xl p-6">
              <h4 className="font-display font-semibold text-foreground mb-2 text-sm">
                Free Consultation
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Every new client gets a{" "}
                <strong className="text-foreground">
                  30-minute free strategy session
                </strong>{" "}
                to discuss your project goals and explore the best approach.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
