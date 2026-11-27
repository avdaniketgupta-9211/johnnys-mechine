import { Link } from "react-router-dom";
import { MapPin, Phone, ArrowUpRight, Clock, Mail } from "lucide-react";
import { BUSINESS, SERVICES } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-carbon border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="Johnny's Machine Shop logo" className="h-11 w-auto object-contain" />
              <span className="leading-none">
                <span className="block font-display text-2xl font-bold tracking-[0.08em] text-white uppercase">Johnny's Machine Shop</span>
                <span className="block text-[11px] font-semibold tracking-[0.32em] text-electric uppercase mt-1">Precision in Motion — Prince Rupert, BC</span>
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-mutedtext">
              Specialized automotive machining and mechanical solutions for motorcycles, scooters, passenger cars and SUVs. Every component. Every detail. Every drive.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 bg-perfblue hover:bg-engblue text-white text-sm font-bold px-5 py-3 transition-colors"><Phone size={15} /> {BUSINESS.phoneDisplay}</a>
              <Link to="/estimate" className="inline-flex items-center gap-2 border border-white/20 hover:border-electric text-white text-sm font-bold px-5 py-3 transition-colors">Request an Estimate <ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-electric">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}><Link to={s.path} className="text-sm text-slate-300 hover:text-white transition-colors">{s.title}</Link></li>
              ))}
              <li><Link to="/services" className="text-sm font-semibold text-white hover:text-electric transition-colors">All Services →</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-electric">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              <li><Link to="/about" className="text-sm text-slate-300 hover:text-white">About Us</Link></li>
              <li><Link to="/gallery" className="text-sm text-slate-300 hover:text-white">Gallery</Link></li>
              <li><Link to="/contact" className="text-sm text-slate-300 hover:text-white">Contact</Link></li>
              <li><Link to="/estimate" className="text-sm text-slate-300 hover:text-white">Request an Estimate</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-electric">Visit</h3>
            <p className="mt-4 flex gap-2 text-sm text-slate-300 leading-relaxed"><MapPin size={16} className="shrink-0 text-electric mt-0.5" /> {BUSINESS.address}</p>
            <p className="mt-3 flex gap-2 text-sm text-slate-300"><Phone size={16} className="shrink-0 text-electric mt-0.5" /> <a href={BUSINESS.phoneHref} className="hover:text-white transition-colors">{BUSINESS.phoneDisplay}</a></p>
            <p className="mt-3 flex gap-2 text-sm text-slate-300"><Mail size={16} className="shrink-0 text-electric mt-0.5" /> <a href={BUSINESS.emailHref} className="hover:text-white transition-colors break-all">{BUSINESS.email}</a></p>
            <p className="mt-3 flex gap-2 text-sm text-slate-300"><Clock size={16} className="shrink-0 text-electric mt-0.5" /> {BUSINESS.hours}</p>
            <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-white transition-colors">Get directions <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-mutedtext">© {new Date().getFullYear()} Johnny's Machine Shop Ltd. All rights reserved. Prince Rupert, British Columbia, Canada.</p>
          <p className="text-xs text-mutedtext">Photography: Pexels contributors — illustrative imagery. <a href="https://www.pexels.com" target="_blank" rel="noreferrer" className="underline hover:text-white">pexels.com</a></p>
        </div>
      </div>
      {/* Mobile conversion bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 lg:hidden border-t border-white/10 bg-[#080C14]/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
        <a href={BUSINESS.phoneHref} className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold uppercase tracking-wider text-white border-r border-white/10"><Phone size={16} className="text-electric" /> Call Now</a>
        <Link to="/estimate" className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold uppercase tracking-wider bg-perfblue text-white">Book Estimate</Link>
      </div>
      <div className="h-12 lg:hidden" />
    </footer>
  );
}
