import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/config/siteConfig";
import ContactConnectionAnimation from "@/components/animations/ContactConnectionAnimation";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import {
  Send,
  MessageSquare,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();

  // Form states (No budget question)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [description, setDescription] = useState("");
  const [preferredMethod, setPreferredMethod] = useState("WhatsApp");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Initialize service from URL query params if present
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
          `I am interested in discussing the "${formattedTitle}" solution for our business. Here are details about our workflow, documents, and current needs:`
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
    setErrorMessage(null);

    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!email.trim() && !phone.trim()) {
      setErrorMessage("Please provide either your Email address or WhatsApp number so we can reach you.");
      return;
    }

    if (!service) {
      setErrorMessage("Please select the service category you are interested in.");
      return;
    }

    if (!description.trim() || description.trim().length < 10) {
      setErrorMessage("Please share a brief description of what you are looking to build (at least 10 characters).");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      try {
        const lead = {
          id: `db-${Date.now()}`,
          name: name.trim(),
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
          service,
          description: description.trim(),
          preferredMethod,
          date: new Date().toISOString(),
        };

        const existing = JSON.parse(localStorage.getItem("databuks_enquiries") || "[]");
        existing.push(lead);
        localStorage.setItem("databuks_enquiries", JSON.stringify(existing));

        setLoading(false);
        setSubmitted(true);
      } catch {
        setLoading(false);
        setErrorMessage("Something went wrong saving your enquiry. Please use our direct WhatsApp option below.");
      }
    }, 700);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hi DataBuks, I’d like to discuss a project.\nName: ${name || "Client"}\nService: ${service || "General enquiry"}\nRequirement: ${description || "Let's connect"}`
    );
    window.open(`https://wa.me/918788606608?text=${text}`, "_blank");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-[#D7DFD8] dark:border-[#2F4940] bg-[#F5F2E9] dark:bg-[#0B1513] text-[#0B1513] dark:text-[#F5F2E9] placeholder:text-[#52605B]/65 dark:placeholder:text-[#B1C7BE]/60 text-sm focus:outline-none focus:border-[#146B58] dark:focus:border-[#B3F5DA] focus:ring-2 focus:ring-[#146B58]/20 dark:focus:ring-[#B3F5DA]/25 transition-colors";

  return (
    <>
      <Helmet>
        <title>Let’s Understand Your Project — Contact DataBuks</title>
        <meta
          name="description"
          content="Discuss your website, custom software application, or AI workflow project with DataBuks. Direct developer consultation in English and Hindi."
        />
        <link rel="canonical" href="https://databuks.org/contact" />
      </Helmet>

      <main className="min-h-screen bg-[#F5F2E9] dark:bg-[#0B1513] text-[#0B1513] dark:text-[#F5F2E9] transition-colors duration-200">
        {/* Header Hero */}
        <section className="bg-[#EDE9DE] dark:bg-[#0E1B18] border-b border-[#D7DFD8] dark:border-[#2F4940] py-14 md:py-18 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA] block">
                Start a Conversation
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9]">
                Let’s understand your project.
              </h1>
              <p className="text-base sm:text-lg text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                Tell us what you're looking to build. We'll review your requirements and respond with straightforward questions or schedule an initial conversation.
              </p>
            </RevealGroup>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 md:py-18 bg-[#F5F2E9] dark:bg-[#0B1513] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Form */}
              <div className="lg:col-span-7 bg-[#FFFEFA] dark:bg-[#12221E] rounded-2xl p-6 sm:p-8 md:p-10 border border-[#D7DFD8] dark:border-[#2F4940] shadow-card">
                {submitted ? (
                  <div className="py-8 text-center space-y-4 animate-in fade-in duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#EDE9DE] dark:bg-[#0E1B18] text-[#146B58] dark:text-[#B3F5DA] border border-[#D7DFD8] dark:border-[#2F4940] flex items-center justify-center mx-auto shadow-subtle">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                      Thank you, {name}!
                    </h2>
                    <p className="text-sm md:text-base text-[#52605B] dark:text-[#B1C7BE] max-w-md mx-auto leading-relaxed">
                      We have received your project details. A member of our team will review your requirements and reach out via your preferred method ({preferredMethod}).
                    </p>
                    <div className="pt-4 border-t border-[#D7DFD8] dark:border-[#2F4940] max-w-md mx-auto space-y-3">
                      <p className="text-xs text-[#52605B] dark:text-[#B1C7BE]">
                        Prefer to discuss immediately? Message us directly on WhatsApp with your note:
                      </p>
                      <button
                        type="button"
                        onClick={handleWhatsAppRedirect}
                        className="btn-primary px-5 py-2.5 text-xs"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Open WhatsApp with your note</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    {errorMessage && (
                      <div className="p-3.5 rounded-xl bg-[#EDE9DE] dark:bg-[#0E1B18] border border-[#146B58] dark:border-[#B3F5DA] text-[#0B1513] dark:text-[#F5F2E9] text-xs sm:text-sm flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#146B58] dark:text-[#B3F5DA]" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div>
                      <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#0B1513] dark:text-[#F5F2E9] mb-1.5">
                        Your Name <span className="text-[#146B58] dark:text-[#B3F5DA]">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ramesh Patel"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#0B1513] dark:text-[#F5F2E9] mb-1.5">
                          WhatsApp / Phone Number <span className="text-[#146B58] dark:text-[#B3F5DA]">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className={inputClass}
                        />
                        <span className="text-[11px] text-[#52605B] dark:text-[#B1C7BE] mt-1 block">
                          Provide at least phone or email
                        </span>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#0B1513] dark:text-[#F5F2E9] mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@business.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-[#0B1513] dark:text-[#F5F2E9] mb-1.5">
                        Service or Product <span className="text-[#146B58] dark:text-[#B3F5DA]">*</span>
                      </label>
                      <select
                        id="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        required
                        className={inputClass}
                      >
                        <option value="">Select a service category...</option>
                        <option value="Website Development">Websites & E-commerce (Business site, store, catalogue)</option>
                        <option value="Apps & Custom Software">Apps & Custom Software (Customer portal, ERP, MVP)</option>
                        <option value="Business Automation">Automation & Integrations (CRM sync, alerts, reporting)</option>
                        <option value="AI Agents & Integrations">AI Agents & RAG Systems (Knowledge search, triage)</option>
                        <option value="Sales Agent (In-House Product)">Sales Agent (Upcoming Product — Early Enquiry)</option>
                        <option value="Customizable Voice Agent (In-House Product)">Customizable Voice Agent (Upcoming Product — Early Enquiry)</option>
                        <option value="Other / Not Sure">Other / Need guidance</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="description" className="block text-xs font-bold uppercase tracking-wider text-[#0B1513] dark:text-[#F5F2E9] mb-1.5">
                        Project Description <span className="text-[#146B58] dark:text-[#B3F5DA]">*</span>
                      </label>
                      <textarea
                        id="description"
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Tell us what you want to achieve, key features, reference websites, or current workflow bottlenecks..."
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="method" className="block text-xs font-bold uppercase tracking-wider text-[#0B1513] dark:text-[#F5F2E9] mb-1.5">
                        Preferred Contact Method
                      </label>
                      <select
                        id="method"
                        value={preferredMethod}
                        onChange={(e) => setPreferredMethod(e.target.value)}
                        className={inputClass}
                      >
                        <option value="WhatsApp">WhatsApp Message</option>
                        <option value="Phone call">Phone Call</option>
                        <option value="Email">Email</option>
                      </select>
                    </div>

                    <p className="text-[11px] text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                      We respect your privacy. The information you share is only used to review your requirements and discuss your project.
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary px-6 py-3.5 text-sm disabled:opacity-50 group"
                    >
                      {loading ? (
                        <span>Submitting enquiry...</span>
                      ) : (
                        <>
                          <span>Submit Project Enquiry</span>
                          <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column */}
              <div className="lg:col-span-5 space-y-6">
                <ContactConnectionAnimation />

                <div className="bg-[#EDE9DE] dark:bg-[#0E1B18] rounded-2xl p-6 sm:p-7 border border-[#D7DFD8] dark:border-[#2F4940] space-y-4 shadow-subtle">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] text-[#146B58] dark:text-[#B3F5DA] flex items-center justify-center shadow-xs">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                      Prefer a quick chat?
                    </h3>
                    <p className="text-xs md:text-sm text-[#52605B] dark:text-[#B1C7BE] mt-1 leading-relaxed">
                      You can message us directly on WhatsApp. We respond promptly during studio hours.
                    </p>
                  </div>

                  <a
                    href={siteConfig.brand.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-primary py-3 px-4 text-xs"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp ({siteConfig.brand.phoneDisplay})</span>
                  </a>

                  <div className="pt-2 text-xs text-[#52605B] dark:text-[#B1C7BE] font-semibold">
                    ✓ {siteConfig.brand.supportedLanguages}
                  </div>
                </div>

                <div className="bg-[#FFFEFA] dark:bg-[#12221E] rounded-2xl p-6 sm:p-7 border border-[#D7DFD8] dark:border-[#2F4940] space-y-4 shadow-card">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA]">
                    Direct Contact Details
                  </h3>

                  <div className="space-y-3 text-xs md:text-sm text-[#0B1513] dark:text-[#F5F2E9]">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1513] dark:text-[#F5F2E9] font-semibold">Location</strong>
                        <span className="text-[#52605B] dark:text-[#B1C7BE]">{siteConfig.brand.addressSummary}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1513] dark:text-[#F5F2E9] font-semibold">Phone / WhatsApp</strong>
                        <span className="text-[#52605B] dark:text-[#B1C7BE]">{siteConfig.brand.phoneDisplay}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1513] dark:text-[#F5F2E9] font-semibold">Email</strong>
                        <span className="text-[#52605B] dark:text-[#B1C7BE]">{siteConfig.brand.email}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1513] dark:text-[#F5F2E9] font-semibold">Working Hours</strong>
                        <span className="text-[#52605B] dark:text-[#B1C7BE]">Monday – Saturday, 10:00 AM – 7:00 PM IST</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFFEFA] dark:bg-[#12221E] rounded-2xl p-6 border border-[#D7DFD8] dark:border-[#2F4940] space-y-2.5 shadow-card">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA]">
                    What happens next?
                  </h3>
                  <ol className="space-y-2 text-xs text-[#52605B] dark:text-[#B1C7BE] leading-relaxed list-decimal pl-4">
                    <li>We review your requirements and check feasibility.</li>
                    <li>We reach out with clarifying questions or schedule a brief call.</li>
                    <li>We prepare a written scope breakdown and milestone estimate.</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
