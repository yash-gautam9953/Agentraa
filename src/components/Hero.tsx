import Link from "next/link";
import { ArrowRight, Code2, Bot, Cloud, ShieldCheck, Layers } from "lucide-react";

const PILLARS = [
  {
    title: "Software Development",
    detail: "Custom websites, web platforms, and mobile apps",
    icon: Code2,
  },
  {
    title: "AI & Automation",
    detail: "Automated workflows and customer response tools",
    icon: Bot,
  },
  {
    title: "Cloud & DevOps",
    detail: "Reliable hosting, deployment, and system scaling",
    icon: Cloud,
  },
  {
    title: "Cybersecurity",
    detail: "Application hardening and data protection",
    icon: ShieldCheck,
  },
  {
    title: "IT Consulting & Integration",
    detail: "Connecting your tools and guiding tech decisions",
    icon: Layers,
  },
];

export default function Hero() {
  return (
    <section id="hero" className="hero-section flex items-center bg-white py-12 sm:min-h-[calc(100svh_-_var(--site-header-height))] sm:py-12 lg:py-16 border-b border-[#E2E8F0]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Core Positioning */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm font-medium text-[#0B1220] mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-accent" aria-hidden="true" />
              Your Technology Solutions Partner
            </div>

            <h1 className="text-[2rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0B1220] mb-5">
              We Solve Business Problems with Technology.
            </h1>

            <p className="mx-auto text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mb-6 sm:mb-8 lg:mx-0">
              We build software, automate workflows, and secure the systems businesses need to work smarter and grow.
            </p>

            <div className="mx-auto flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4 lg:mx-0 lg:justify-start">
              <Link
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-brand-accent hover:bg-brand-accent-hover rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-accent"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#solutions"
                className="inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-[#0B1220] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-accent"
              >
                Explore Our Solutions
              </Link>
            </div>
          </div>

          {/* Right: Clean Capabilities Summary Card */}
          <div className="hero-capabilities hidden sm:block mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none">
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-5 lg:p-7">
              <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-brand-accent to-brand-accent-hover mb-5 lg:mx-0" />
              <h2 className="text-center text-base font-semibold text-[#0B1220] mb-4 lg:text-left">
                How We Help Businesses Grow
              </h2>
              <ul className="grid grid-cols-2 gap-2 lg:block lg:space-y-3.5">
                {PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      className="flex items-start gap-2 lg:gap-3.5 rounded-xl bg-white border border-[#E2E8F0] p-2.5 lg:p-3.5"
                    >
                      <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-[#0B1220]">
                          {item.title}
                        </div>
                        <div className="hidden lg:block text-sm text-[#475569]">
                          {item.detail}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
