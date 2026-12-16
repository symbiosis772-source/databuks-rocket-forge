import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { siteConfig } from "@/config/siteConfig";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Separator } from "@/components/ui/separator";

export const Privacy: React.FC = () => {
  return (
    <div className="px-3 sm:px-6 pt-6 pb-16">
      <SEO
        title="Privacy Policy — DataBuks"
        description="Privacy policy of DataBuks Technology Services. How we handle project enquiries, client data and communications."
        path="/privacy"
      />

      <Paper
        as="article"
        stock="paper"
        rules="ruled"
        tape="both"
        tapeKind="masking"
        tilt={false}
        seed="privacy-doc"
        className="mx-auto max-w-4xl pt-8 pb-12 px-5 sm:pe-12 sm:ps-16 space-y-6 text-ink text-[15px] sm:text-[16px] leading-7"
      >
        <div className="space-y-2">
          <Link to="/" className="font-type text-xs uppercase text-pencil-text hover:underline inline-block">
            ← Back to Home
          </Link>
          <Lettering as="h1" size="lg" tone="sky" seed="privacy-h1" className="text-4xl sm:text-5xl">
            Privacy Policy
          </Lettering>
          <p className="font-type text-xs text-pencil-text">
            Last updated: 2026 • {siteConfig.brand.legalName} ({siteConfig.brand.addressSummary})
          </p>
        </div>

        <Separator variant="stitched" />

        <section className="space-y-2">
          <h2 className="font-script text-2xl font-bold text-ink">1. Overview</h2>
          <p className="text-ink-soft">
            {siteConfig.brand.legalName} (&ldquo;DataBuks&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) respects your privacy. This policy outlines how we handle information received when you visit our website (databuks.org), submit an enquiry form, or contact us via WhatsApp, phone, or email.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-script text-2xl font-bold text-ink">2. Information We Collect</h2>
          <p className="text-ink-soft">
            We only collect information necessary to respond to your project enquiries and provide software development services:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-ink-soft">
            <li><strong className="text-ink">Contact details:</strong> Name, email address, phone/WhatsApp number.</li>
            <li><strong className="text-ink">Project requirements:</strong> Service requested and business needs described in your brief.</li>
            <li><strong className="text-ink">Technical logs:</strong> Basic security telemetry for hosting integrity.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-script text-2xl font-bold text-ink">3. How We Use Information</h2>
          <p className="text-ink-soft">
            Information provided is used solely to prepare written project proposals, answer your questions directly, and communicate during software delivery. We never sell or rent contact details to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-script text-2xl font-bold text-ink">4. Contact Regarding Privacy</h2>
          <p className="text-ink-soft">
            For data deletion or privacy enquiries, email{" "}
            <a href={`mailto:${siteConfig.brand.email}`} className="font-bold text-link underline">
              {siteConfig.brand.email}
            </a>
            .
          </p>
        </section>
      </Paper>
    </div>
  );
};

export default Privacy;
