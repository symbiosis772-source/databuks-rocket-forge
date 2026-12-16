import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SEO from "@/components/SEO";
import { siteConfig } from "@/config/siteConfig";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { Mascot } from "@/components/ui/mascot";
import { toast } from "sonner";

const SERVICE_OPTIONS = [
  "Website Development",
  "Apps & Custom Software",
  "Business Automation",
  "AI Agents & Integrations",
  "Sales Agent (In-House Product)",
  "Customizable Voice Agent (In-House Product)",
  "General Project / Consultation",
];

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Website Development");
  const [description, setDescription] = useState("");
  const [preferredMethod, setPreferredMethod] = useState("WhatsApp");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const solutionParam = searchParams.get("solution");
    const serviceParam = searchParams.get("service");
    const productParam = searchParams.get("product");

    if (solutionParam) {
      setService("AI Agents & Integrations");
      const formattedTitle = solutionParam
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      setDescription(
        (prev) =>
          prev ||
          `I am interested in discussing the "${formattedTitle}" solution for our business. Here are details about our workflow and needs:`
      );
    } else if (serviceParam || productParam) {
      const lower = (serviceParam || productParam || "").toLowerCase();
      if (lower.includes("sales")) setService("Sales Agent (In-House Product)");
      else if (lower.includes("voice")) setService("Customizable Voice Agent (In-House Product)");
      else if (lower.includes("website")) setService("Website Development");
      else if (lower.includes("app") || lower.includes("software")) setService("Apps & Custom Software");
      else if (lower.includes("auto")) setService("Business Automation");
      else if (lower.includes("ai")) setService("AI Agents & Integrations");
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (!email.trim() && !phone.trim()) {
      toast.error("Please provide either an email address or a phone/WhatsApp number.");
      return;
    }
    if (!description.trim()) {
      toast.error("Please share a quick note about your project.");
      return;
    }
    setSubmitted(true);
    toast.success("Enquiry note recorded! Our team will respond shortly.");
  };

  return (
    <div className="pb-10">
      <SEO
        title="Contact DataBuks — Discuss Your Software or AI Project"
        description="Get in touch with DataBuks Technology Services in Nagpur, India. Discuss websites, custom software, automation, or upcoming AI products."
        path="/contact"
      />

      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed="contact-hero"
          className="mx-auto max-w-6xl px-6 pt-10 pb-10 sm:px-12"
        >
          <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-pencil-text">
            Start a Conversation
          </p>
          <Lettering
            as="h1"
            size="xl"
            tone="sky"
            wobble={0.35}
            seed="contact-h1"
            className="text-4xl sm:text-6xl mt-2"
          >
            Let&rsquo;s map out your project.
          </Lettering>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft leading-relaxed">
            Share what you are looking to build, simplify, or automate. We respond personally with questions, ideas, and a written scoping plan.
          </p>
        </Paper>
      </div>

      <section className="px-3 sm:px-6">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-8 items-start">
          {/* Form Sheet */}
          <Paper
            stock="paper"
            fastener="clip"
            tilt={false}
            seed="contact-form-sheet"
            className="p-6 sm:p-10"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <Mascot pose="celebrate" size={120} className="mx-auto" />
                <Badge tone="grass" size="lg">Enquiry Received</Badge>
                <h2 className="font-script text-4xl font-bold text-ink">
                  Thanks for writing in, {name}!
                </h2>
                <p className="text-ink-soft max-w-md mx-auto leading-relaxed">
                  We&rsquo;ve noted your interest in <strong>{service}</strong> and will reach out via{" "}
                  <strong>{preferredMethod}</strong> shortly.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Button type="button" variant="outline" onClick={() => setSubmitted(false)}>
                    Send another note
                  </Button>
                  <Button asChild>
                    <a href={siteConfig.brand.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <Icon name="message-circle" />
                      <span>Message directly on WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-base font-bold text-ink">What would you like help with?</Label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {SERVICE_OPTIONS.map((opt) => {
                      const active = service === opt;
                      return (
                        <Button
                          key={opt}
                          type="button"
                          size="xs"
                          variant={active ? "default" : "outline"}
                          aria-pressed={active}
                          onClick={() => setService(opt)}
                        >
                          {opt}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name">Your name *</Label>
                    <Input
                      id="contact-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-email">Email address *</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-phone">Phone / WhatsApp number</Label>
                    <Input
                      id="contact-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Preferred reply channel</Label>
                    <div className="flex gap-2 pt-1">
                      {["WhatsApp", "Email", "Call"].map((ch) => (
                        <Button
                          key={ch}
                          type="button"
                          size="sm"
                          variant={preferredMethod === ch ? "default" : "outline"}
                          onClick={() => setPreferredMethod(ch)}
                        >
                          {ch}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-desc">Project notes &amp; goals *</Label>
                  <Textarea
                    id="contact-desc"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly explain what you want to build, simplify, or automate..."
                    rows={5}
                    required
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button type="submit" size="lg">
                    <span>Submit Enquiry</span>
                    <Icon name="arrow-right" />
                  </Button>
                  <Button asChild type="button" variant="outline" size="lg">
                    <a href={siteConfig.brand.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <Icon name="message-circle" />
                      <span>Or message on WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </form>
            )}
          </Paper>

          {/* Direct Details & Desk Note */}
          <div className="space-y-6">
            <IndexCard flag="sky" seed="contact-direct-card" className="max-w-none min-h-0">
              <IndexCardHeader className="h-auto pt-4 pb-2">
                <IndexCardTitle>Direct Desk Details</IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="space-y-3 text-[15px] leading-6">
                <div>
                  <p className="font-type text-xs text-pencil-text">Email</p>
                  <a href={`mailto:${siteConfig.brand.email}`} className="font-bold text-link underline">
                    {siteConfig.brand.email}
                  </a>
                </div>
                <div>
                  <p className="font-type text-xs text-pencil-text">Phone &amp; WhatsApp</p>
                  <a href={`tel:${siteConfig.brand.whatsappNumber}`} className="font-bold text-ink">
                    {siteConfig.brand.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="font-type text-xs text-pencil-text">Studio Base</p>
                  <p className="text-ink-soft">{siteConfig.brand.addressSummary}</p>
                </div>
              </IndexCardContent>
            </IndexCard>

            <StickyNote color="yellow" fastener="pin" seed="contact-sticky" className="w-full min-h-0">
              <StickyNoteTitle>No hard sell</StickyNoteTitle>
              <StickyNoteContent className="text-base leading-snug pt-1">
                We communicate in {siteConfig.brand.supportedLanguages}, and give you clear written options before any work starts.
              </StickyNoteContent>
            </StickyNote>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
