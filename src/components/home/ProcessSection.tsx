import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { MOTION_EASE, RevealGroup } from "@/components/motion/MotionPrimitives";

const METRICS = [
  { value: 4, suffix: "", label: "Core engineering practices" },
  { value: 12, suffix: "", label: "Published client case studies" },
  { value: 2, suffix: "", label: "Flagship AI tools in development" },
];

const STEPS = [
  { num: "01", title: "Understand", description: "Audit workflows, data sources, and buyer goals directly with engineering leads." },
  { num: "02", title: "Plan", description: "Document architecture, screens, milestones, and fixed-scope pricing factors upfront." },
  { num: "03", title: "Build", description: "Ship incrementally with staging previews and clean full-stack implementation." },
  { num: "04", title: "Launch", description: "Deploy to your accounts with telemetry and 100% source code handover." },
];

const CountMetric: React.FC<{ target: number }> = ({ target }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();
  const [val, setVal] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setVal(target);
      return;
    }
    let cur = 0;
    const t = setInterval(() => {
      cur += 1;
      setVal(cur);
      if (cur >= target) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, [inView, target, prefersReducedMotion]);

  return <span ref={ref}>{val}</span>;
};

export const ProcessSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFC] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-14">
        {/* Global Presence & Minimal Factual Counters */}
        <RevealGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              About &amp; Global Presence
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Rooted in Nagpur, India. Shipping cleanly worldwide.
            </h2>
            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
              You collaborate directly with engineers building your software — combining documented scoping, clear milestones, and complete source ownership.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {METRICS.map((m) => (
              <div key={m.label} className="card-surface p-5 space-y-1.5">
                <div className="text-3xl font-extrabold text-[#2563EB]">
                  <CountMetric target={m.value} />
                </div>
                <p className="text-xs font-medium text-[#475569] leading-snug">{m.label}</p>
              </div>
            ))}
          </div>
        </RevealGroup>

        {/* 4-Stage Delivery Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((st, idx) => (
            <motion.div
              key={st.num}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: MOTION_EASE }}
              className="card-surface p-6 space-y-3"
            >
              <span className="inline-flex px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] font-mono text-xs font-bold">
                {st.num}
              </span>
              <h3 className="text-lg font-bold text-[#0F172A]">{st.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed">{st.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
