import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, accent, desc, img, alt, crumbs }: { eyebrow: string; title: string; accent?: string; desc: string; img: string; alt: string; crumbs: { label: string; to?: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-carbon">
      <div className="absolute inset-0">
        <img src={img} alt={alt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080C14] via-[#080C14]/75 to-[#080C14]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-transparent to-[#080C14]/60" />
      </div>
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-36 pb-20 lg:pt-44 lg:pb-28">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-slate-400">
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {c.to ? <Link to={c.to} className="hover:text-white transition-colors">{c.label}</Link> : <span className="text-electric">{c.label}</span>}
              {i < crumbs.length - 1 && <ChevronRight size={13} className="text-slate-500" />}
            </span>
          ))}
        </nav>
        <Reveal>
          <p className="mt-6 text-[12px] font-bold tracking-[0.34em] uppercase text-electric">{eyebrow}</p>
          <h1 className="mt-3 font-display font-bold uppercase leading-[0.92] tracking-tight text-white text-[44px] sm:text-[64px] lg:text-[84px]">
            {title} {accent && <span className="text-perfblue">{accent}</span>}
          </h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">{desc}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/estimate" className="inline-flex items-center gap-2 bg-perfblue hover:bg-engblue text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 transition-all hover:gap-3">Request an Estimate <ArrowRight size={16} /></Link>
            <Link to="/services" className="inline-flex items-center gap-2 border border-white/25 hover:border-electric text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 transition-colors backdrop-blur-sm">All Services</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
