import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useInquiry } from "@/context/InquiryContext";
import { siteConfig } from "@/config/siteConfig";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Separator } from "@/components/ui/separator";

const FOCUS_OPTIONS = [
  "Website Development",
  "Apps & Custom Software",
  "AI & Automation",
  "RAG & Knowledge Systems",
  "Sales Agent",
  "Customizable Voice Agent",
];

export const ProjectInquiryDrawer: React.FC = () => {
  const { isOpen, selectedService, closeInquiry, setSelectedService } = useInquiry();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      toast.error("Please fill in your name, email, and brief project notes.");
      return;
    }
    setSubmitted(true);
    toast.success("Project note received! We'll follow up shortly.");
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeInquiry()}>
      <SheetContent side="right" className="w-[92vw] sm:max-w-lg overflow-y-auto">
        <SheetHeader className="text-left">
          <div className="flex items-center gap-2 mb-1">
            <Badge tone="sky" size="sm">Project Brief</Badge>
          </div>
          <SheetTitle className="font-script text-3xl sm:text-4xl text-ink">
            Discuss Your Project
          </SheetTitle>
          <SheetDescription className="text-ink-soft text-[15px]">
            Tell us what you want to build or simplify. Our engineering team responds with a written plan and clear next steps.
          </SheetDescription>
        </SheetHeader>

        <Separator variant="stitched" className="my-4" />

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <Badge tone="grass" size="lg">Note Recorded</Badge>
            <h3 className="font-script text-3xl font-bold text-ink">
              Thanks, {name}!
            </h3>
            <p className="text-ink-soft text-base">
              We have logged your brief regarding <strong>{selectedService}</strong>. We will write back to{" "}
              <span className="font-bold text-ink">{email}</span> within one business day.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <Button type="button" onClick={closeInquiry}>
                Done
              </Button>
              <Button asChild variant="outline">
                <a href={siteConfig.brand.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="message-circle" />
                  <span>Message on WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 pt-1">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-ink">Focus area</Label>
              <div className="flex flex-wrap gap-2">
                {FOCUS_OPTIONS.map((opt) => {
                  const active = selectedService === opt;
                  return (
                    <Button
                      key={opt}
                      type="button"
                      size="xs"
                      variant={active ? "default" : "outline"}
                      aria-pressed={active}
                      onClick={() => setSelectedService(opt)}
                    >
                      {opt}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="drawer-name">Your name *</Label>
              <Input
                id="drawer-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Kulkarni"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="drawer-email">Email address *</Label>
                <Input
                  id="drawer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="drawer-company">Company</Label>
                <Input
                  id="drawer-company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="drawer-details">What are you looking to build or streamline? *</Label>
              <Textarea
                id="drawer-details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share a quick overview of your goals, current tools, or workflow..."
                rows={4}
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button type="submit" size="lg" className="flex-1">
                <span>Send Project Brief</span>
                <Icon name="arrow-right" />
              </Button>
              <Button asChild type="button" variant="outline" size="lg">
                <a href={siteConfig.brand.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="message-circle" />
                  <span>WhatsApp</span>
                </a>
              </Button>
            </div>

            <p className="text-xs text-ink-muted text-center pt-1">
              Or use the full enquiry form on our{" "}
              <Link
                to="/contact"
                onClick={closeInquiry}
                className="underline text-link font-bold"
              >
                Contact page
              </Link>
              .
            </p>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default ProjectInquiryDrawer;
