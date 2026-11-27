import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, Phone, ArrowRight, ArrowUpRight } from "lucide-react";
import { BUSINESS, MEDIA, SERVICES } from "../data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setMegaOpen(false); }, [location.pathname]);

  const openMega = () => { if (closeTimer.current) window.clearTimeout(closeTimer.current); setMegaOpen(true); };
  const scheduleClose = () => { closeTimer.current = window.setTimeout(() => setMegaOpen(false), 180); };

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors ${isActive ? "text-white" : "text-slate-300 hover:text-white"}`;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#080C14]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.45)]" : "bg-gradient-to-b from-black/70 to-transparent border-b border-transparent"}`}>
        <div className={`mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10 transition-all duration-500 ${scrolled ? "h-14 lg:h-16" : "h-[72px] lg:h-[84px]"}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Johnny's Machine Shop — Home">
            <img src="/logo.png" alt="Johnny's Machine Shop logo" className="h-10 w-auto object-contain" />
            <span className="leading-none">
              <span className="block font-display text-[19px] font-bold tracking-[0.08em] text-white uppercase">Johnny's</span>
              <span className="block text-[10px] font-semibold tracking-[0.32em] text-electric uppercase mt-0.5">Machine Shop Ltd.</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            <NavLink to="/" className={linkCls}>Home</NavLink>
            <NavLink to="/about" className={linkCls}>About</NavLink>
            <div className="relative" onMouseEnter={openMega} onMouseLeave={scheduleClose}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((v) => !v)}
                onFocus={openMega}
                className="flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold tracking-[0.14em] uppercase text-slate-300 hover:text-white transition-colors"
              >
                Services <ChevronDown size={14} className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
              </button>
              {/* Mega menu */}
              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-300 ${megaOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-2 pointer-events-none"}`}
                onMouseEnter={openMega}
                onMouseLeave={scheduleClose}
              >
                <div className="w-[720px] overflow-hidden rounded-xl border border-white/10 bg-[#0B1220]/95 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
                  <div className="grid grid-cols-2">
                    <Link to="/services/two-wheeler" className="group relative h-[240px] overflow-hidden" onClick={() => setMegaOpen(false)}>
                      <img src={MEDIA.motoHero} alt="Motorcycle mechanic repairing an engine" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/40 to-transparent" />
                      <div className="absolute bottom-0 p-5">
                        <p className="text-[11px] font-bold tracking-[0.28em] text-electric">01 / TWO WHEELS</p>
                        <p className="font-display text-2xl font-bold uppercase text-white mt-1">Two-Wheeler Services</p>
                        <p className="text-xs text-slate-300 mt-1">Motorcycles &amp; scooters</p>
                      </div>
                    </Link>
                    <Link to="/services/four-wheeler" className="group relative h-[240px] overflow-hidden" onClick={() => setMegaOpen(false)}>
                      <img src={MEDIA.carHero} alt="Mechanic performing engine maintenance on a car" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/40 to-transparent" />
                      <div className="absolute bottom-0 p-5">
                        <p className="text-[11px] font-bold tracking-[0.28em] text-electric">02 / FOUR WHEELS</p>
                        <p className="font-display text-2xl font-bold uppercase text-white mt-1">Four-Wheeler Services</p>
                        <p className="text-xs text-slate-300 mt-1">Passenger cars &amp; SUVs</p>
                      </div>
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-white/5">
                    {SERVICES.slice(2).map((s) => (
                      <Link key={s.id} to={s.path} onClick={() => setMegaOpen(false)} className="group bg-[#0B1220] px-5 py-4 hover:bg-[#101C30] transition-colors">
                        <span className="flex items-center justify-between text-sm font-semibold text-white">{s.title} <ArrowUpRight size={14} className="text-electric opacity-0 group-hover:opacity-100 transition-opacity" /></span>
                        <span className="block text-xs text-mutedtext mt-1">{s.short}</span>
                      </Link>
                    ))}
                    <Link to="/services" onClick={() => setMegaOpen(false)} className="bg-perfblue px-5 py-4 flex items-center justify-between text-sm font-bold text-white hover:bg-engblue transition-colors">
                      View all services <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <NavLink to="/gallery" className={linkCls}>Gallery</NavLink>
            <NavLink to="/contact" className={linkCls}>Contact</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <a href={BUSINESS.phoneHref} className="hidden xl:flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors">
              <Phone size={15} className="text-electric" /> {BUSINESS.phoneDisplay}
            </a>
            <Link to="/estimate" className="hidden sm:inline-flex items-center gap-2 bg-perfblue hover:bg-engblue text-white text-[13px] font-bold tracking-[0.1em] uppercase px-5 py-2.5 transition-all hover:gap-3">
              Get an Estimate <ArrowRight size={15} />
            </Link>
            <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open menu" className="lg:hidden grid h-10 w-10 place-items-center border border-white/15 text-white bg-white/5 backdrop-blur">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <div className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${mobileOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setMobileOpen(false)} />
        <aside className={`absolute right-0 top-0 h-full w-[88%] max-w-sm bg-[#0B1220] border-l border-white/10 flex flex-col transition-transform duration-500 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`} aria-label="Mobile navigation">
          <div className="flex items-center justify-between px-6 h-[72px] border-b border-white/10">
            <span className="font-display text-lg font-bold uppercase tracking-widest text-white">Menu</span>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center border border-white/15 text-white"><X size={20} /></button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
            <Link to="/" className="block py-3 font-display text-2xl font-semibold uppercase text-white border-b border-white/5">Home</Link>
            <Link to="/about" className="block py-3 font-display text-2xl font-semibold uppercase text-white border-b border-white/5">About Us</Link>
            <button type="button" onClick={() => setMobileServices((v) => !v)} aria-expanded={mobileServices} className="flex w-full items-center justify-between py-3 font-display text-2xl font-semibold uppercase text-white border-b border-white/5">
              Services <ChevronDown size={20} className={`transition-transform ${mobileServices ? "rotate-180" : ""}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${mobileServices ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}`}>
              {SERVICES.map((s) => (
                <Link key={s.id} to={s.path} className="flex items-center justify-between py-3 pl-3 text-sm font-medium text-slate-300 border-b border-white/5">
                  {s.title} <ArrowUpRight size={14} className="text-electric" />
                </Link>
              ))}
              <Link to="/services" className="block py-3 pl-3 text-sm font-bold text-electric">View all services →</Link>
            </div>
            <Link to="/gallery" className="block py-3 font-display text-2xl font-semibold uppercase text-white border-b border-white/5">Gallery</Link>
            <Link to="/contact" className="block py-3 font-display text-2xl font-semibold uppercase text-white border-b border-white/5">Contact</Link>
            <div className="pt-6 space-y-3">
              <Link to="/estimate" className="flex items-center justify-center gap-2 bg-perfblue text-white font-bold uppercase tracking-widest text-sm py-4">Get an Estimate <ArrowRight size={16} /></Link>
              <a href={BUSINESS.phoneHref} className="flex items-center justify-center gap-2 border border-white/20 text-white font-bold uppercase tracking-widest text-sm py-4"><Phone size={16} /> Call {BUSINESS.phoneDisplay}</a>
              <p className="text-xs text-mutedtext text-center pt-2">{BUSINESS.addressShort}<br />{BUSINESS.hours}</p>
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}
