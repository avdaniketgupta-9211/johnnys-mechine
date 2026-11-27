import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Pause, Play, Volume2, VolumeX, ChevronDown } from "lucide-react";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import Faq from "../components/Faq";
import { MEDIA, FAQS, BUSINESS } from "../data/site";

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { v.play().catch(() => {}); setPlaying(true); }
        else { v.pause(); setPlaying(false); }
      });
    }, { threshold: 0.1 });
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-carbon" aria-label="Hero">
      <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={MEDIA.heroPoster} aria-hidden="true">
        <source src={MEDIA.heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#080C14]/90 via-[#080C14]/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-transparent to-[#080C14]/40" />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-28 pt-40">
        <p className="fade-up text-[11px] sm:text-xs font-bold tracking-[0.36em] uppercase text-electric">Automotive Machining / Prince Rupert, BC</p>
        <h1 className="mt-4 font-display font-bold uppercase leading-[0.9] tracking-tight text-white text-[52px] sm:text-[84px] lg:text-[108px]">
          <span className="hero-line"><span>Precision Built.</span></span>
          <span className="hero-line"><span className="text-perfblue">Performance Driven.</span></span>
        </h1>
        <p className="fade-up mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200" style={{ animationDelay: ".25s" }}>
          Specialized automotive machining and mechanical solutions for motorcycles, scooters, cars and SUVs.
        </p>
        <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".35s" }}>
          <Link to="/estimate" className="group inline-flex items-center gap-2 bg-perfblue hover:bg-engblue text-white font-bold uppercase tracking-[0.1em] text-sm px-8 py-4 transition-all hover:gap-3">
            Request an Estimate <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/services" className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-bold uppercase tracking-[0.1em] text-sm px-8 py-4 backdrop-blur-sm transition-colors">
            Explore Our Services
          </Link>
        </div>
        <div className="fade-up mt-10 flex items-center gap-6 text-xs font-semibold tracking-wider uppercase text-slate-400" style={{ animationDelay: ".45s" }}>
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-perfblue" /> {BUSINESS.addressShort}</span>
          <span className="hidden sm:block">{BUSINESS.hours}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute right-4 sm:right-6 bottom-24 lg:bottom-28 z-10 flex gap-2">
        <button type="button" onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"} className="grid h-10 w-10 place-items-center border border-white/25 bg-black/40 backdrop-blur text-white hover:border-electric transition-colors">
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute video" : "Mute video"} className="grid h-10 w-10 place-items-center border border-white/25 bg-black/40 backdrop-blur text-white hover:border-electric transition-colors">
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-2 text-slate-400">
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/25 pt-1.5"><span className="scroll-dot h-1.5 w-1.5 rounded-full bg-electric" /></span>
      </div>
    </section>
  );
}

function MotionVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    }, { threshold: 0.15 });
    obs.observe(v);
    return () => obs.disconnect();
  }, []);
  return (
    <video ref={ref} className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={MEDIA.motionPoster} aria-hidden="true">
      <source src={MEDIA.motionVideo} type="video/mp4" />
    </video>
  );
}

export default function Home() {
  return (
    <>
      <HeroVideo />

      {/* Marquee strip */}
      <div className="overflow-hidden border-y border-white/10 bg-navy py-3" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">
              {["Engine Machining", "Two-Wheelers", "Four-Wheelers", "Component Repair", "Engine Reconditioning", "Cylinder Head Services", "Prince Rupert, BC"].map((t) => (
                <span key={t} className="flex items-center gap-10">{t} <span className="text-perfblue">◆</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 02 — Choose your machine */}
      <section className="bg-carbon py-16 lg:py-24" aria-labelledby="choose-heading">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">02 / Choose Your Machine</p>
                <h2 id="choose-heading" className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-none text-white">Two Wheels. <span className="text-perfblue">Four Wheels.</span></h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mutedtext">Select your vehicle category to explore the services built for it — then request an estimate in minutes.</p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-4">
            <Reveal>
              <Link to="/services/two-wheeler?vehicle=motorcycle" className="group relative block h-[420px] sm:h-[520px] overflow-hidden" aria-label="Two-wheeler services — motorcycles and scooters">
                <img src={MEDIA.motoHero} alt="Mechanic repairing a motorcycle engine in a workshop" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.3em] text-electric">01 / MOTORCYCLES &amp; SCOOTERS</p>
                    <p className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-none">Two Wheels</p>
                    <p className="mt-2 text-sm text-slate-300">Machining &amp; mechanical solutions for bikes.</p>
                  </div>
                  <span className="grid h-13 w-13 shrink-0 place-items-center bg-perfblue text-white transition-transform duration-500 group-hover:translate-x-1.5" style={{ height: 52, width: 52 }}><ArrowRight size={22} /></span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={1}>
              <Link to="/services/four-wheeler?vehicle=passenger-car" className="group relative block h-[420px] sm:h-[520px] overflow-hidden" aria-label="Four-wheeler services — cars and SUVs">
                <img src={MEDIA.carHero} alt="Mechanic performing engine maintenance on a passenger car" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.3em] text-electric">02 / CARS &amp; SUVs</p>
                    <p className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-none">Four Wheels</p>
                    <p className="mt-2 text-sm text-slate-300">Machining &amp; mechanical solutions for cars.</p>
                  </div>
                  <span className="grid h-13 w-13 shrink-0 place-items-center bg-perfblue text-white transition-transform duration-500 group-hover:translate-x-1.5" style={{ height: 52, width: 52 }}><ArrowRight size={22} /></span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — Editorial about */}
      <section className="bg-arctic text-slate-900 py-16 lg:py-24" aria-labelledby="about-heading">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden">
                <img src={MEDIA.motoWorkshop} alt="Mechanic working on a motorcycle in a garage workshop" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-5 -right-2 sm:right-6 bg-carbon text-white px-5 py-4 shadow-2xl">
                <p className="font-display text-2xl font-bold uppercase leading-none">Prince Rupert</p>
                <p className="text-[11px] tracking-[0.28em] uppercase text-electric mt-1">British Columbia, Canada</p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal delay={1}>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">03 / Our Story</p>
              <h2 id="about-heading" className="mt-3 font-display text-4xl sm:text-5xl lg:text-[64px] font-bold uppercase leading-[0.95] tracking-tight">
                Every Component.<br />Every Detail.<br /><span className="text-perfblue">Every Drive.</span>
              </h2>
              <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-slate-600">
                Johnny's Machine Shop Ltd. provides specialized automotive machining and mechanical solutions from our workshop at 8 Cow Bay Rd in Prince Rupert. We work exclusively on motorcycles, scooters, passenger cars and SUVs — bringing a precision-focused approach to every engine component we handle.
              </p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
                Our approach is simple: clear communication, careful workmanship and attention to detail on every job — so you can get back on the road with confidence.
              </p>
              <Link to="/about" className="group mt-8 inline-flex items-center gap-2 font-bold uppercase tracking-[0.12em] text-sm text-perfblue">
                Discover Our Story <ArrowRight size={17} className="transition-transform group-hover:translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — Services bento */}
      <section className="bg-navy py-16 lg:py-24" aria-labelledby="services-heading">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">04 / Automotive Services</p>
                <h2 id="services-heading" className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-none text-white">Built Around <span className="text-perfblue">The Engine</span></h2>
              </div>
              <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white border border-white/20 px-5 py-3 hover:border-electric transition-colors">All Services <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Reveal className="col-span-2 row-span-2">
              <Link to="/services/engine-machining" className="group relative block h-full min-h-[420px] overflow-hidden">
                <img src={MEDIA.crankshaft} alt="Mechanic installing a crankshaft in an engine block" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/95 via-[#080C14]/25 to-transparent" />
                <div className="absolute bottom-0 p-7">
                  <p className="text-[11px] font-bold tracking-[0.3em] text-electric">FEATURED SERVICE</p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-none">Engine Machining</p>
                  <p className="mt-2 max-w-sm text-sm text-slate-300">Precision machining of pistons, crankshafts, blocks and cylinder heads.</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">Explore <ArrowUpRight size={15} className="text-electric" /></span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={1}>
              <Link to="/services/two-wheeler" className="group relative block h-[200px] sm:h-[252px] overflow-hidden">
                <img src={MEDIA.motoEngine} alt="Detailed view of a motorcycle engine" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/90 to-transparent" />
                <div className="absolute bottom-0 p-5"><p className="font-display text-xl font-bold uppercase text-white leading-tight">Motorcycle Machining</p><p className="text-xs text-slate-300 mt-1">Two-wheeler services →</p></div>
              </Link>
            </Reveal>
            <Reveal delay={2}>
              <Link to="/services/four-wheeler" className="group relative block h-[200px] sm:h-[252px] overflow-hidden">
                <img src={MEDIA.carEngine} alt="Mechanic repairing a car engine" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/90 to-transparent" />
                <div className="absolute bottom-0 p-5"><p className="font-display text-xl font-bold uppercase text-white leading-tight">Car Engine Machining</p><p className="text-xs text-slate-300 mt-1">Four-wheeler services →</p></div>
              </Link>
            </Reveal>
            <Reveal delay={1}>
              <Link to="/services/engine-reconditioning" className="group relative block h-[200px] sm:h-[252px] overflow-hidden">
                <img src={MEDIA.engineBlock} alt="Engine block assembly in a workshop" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/90 to-transparent" />
                <div className="absolute bottom-0 p-5"><p className="font-display text-xl font-bold uppercase text-white leading-tight">Engine Reconditioning</p><p className="text-xs text-slate-300 mt-1">Reconditioning →</p></div>
              </Link>
            </Reveal>
            <Reveal delay={2}>
              <Link to="/services/component-repair" className="group relative block h-[200px] sm:h-[252px] overflow-hidden">
                <img src={MEDIA.cylinderHead} alt="Cylinder head and engine components" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/90 to-transparent" />
                <div className="absolute bottom-0 p-5"><p className="font-display text-xl font-bold uppercase text-white leading-tight">Cylinder Head Services</p><p className="text-xs text-slate-300 mt-1">Component repair →</p></div>
              </Link>
            </Reveal>
            <Reveal delay={3} className="col-span-2">
              <Link to="/services/component-repair" className="group flex h-full min-h-[120px] items-center justify-between gap-4 bg-perfblue px-7 py-6 hover:bg-engblue transition-colors">
                <div>
                  <p className="font-display text-2xl font-bold uppercase text-white leading-none">Precision Component Repair</p>
                  <p className="text-sm text-blue-100 mt-1.5">Component-focused repair for two- and four-wheelers.</p>
                </div>
                <ArrowRight size={26} className="shrink-0 text-white transition-transform group-hover:translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 — Engineering in motion */}
      <section className="relative overflow-hidden bg-carbon" aria-labelledby="motion-heading">
        <div className="relative h-[70vh] min-h-[480px]">
          <MotionVideo />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080C14]/85 via-[#080C14]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-transparent to-transparent" />
          <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-center px-4 sm:px-6 lg:px-10">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">05 / Engineering in Motion</p>
              <h2 id="motion-heading" className="mt-3 max-w-3xl font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.95] text-white">
                Precision is not an option.<br /><span className="text-perfblue">It's the foundation.</span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300">Every piston, crankshaft and cylinder head passes through careful hands and exacting standards — because your drive depends on it.</p>
              <Link to="/services/engine-machining" className="group mt-7 inline-flex items-center gap-2 font-bold uppercase tracking-[0.12em] text-sm text-white border-b-2 border-perfblue pb-1.5">See Engine Machining <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 — Customer experience */}
      <section className="bg-silverblue text-slate-900 py-16 lg:py-24" aria-labelledby="process-heading">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">06 / Customer Experience</p>
            <h2 id="process-heading" className="mt-2 max-w-2xl font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95]">A better way to get back <span className="text-perfblue">on the road.</span></h2>
          </Reveal>
          <div className="relative mt-14">
            <div className="hidden lg:block absolute left-0 right-0 top-6 h-px bg-slate-900/15" aria-hidden="true">
              <div className="progress-anim h-px bg-perfblue" style={{ width: "100%" }} />
            </div>
            <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
              {[
                { n: "01", t: "Tell us about your vehicle", d: "Share your vehicle type, make, model and what you need help with — online or by phone." },
                { n: "02", t: "Discuss your requirements", d: "We talk through your vehicle and the service you need, with clear next steps." },
                { n: "03", t: "Receive an estimate", d: "You receive an estimate based on the information you provided." },
                { n: "04", t: "Arrange your service", d: "Confirm your service and we will arrange the work with you." },
              ].map((s, i) => (
                <Reveal key={s.n} delay={(i % 4) as 0 | 1 | 2 | 3}>
                  <li className="relative">
                    <span className="relative z-10 grid h-12 w-12 place-items-center bg-carbon text-white font-display text-lg font-bold" style={{ clipPath: "polygon(0 0, 100% 0, 100% 78%, 78% 100%, 0 100%)" }}>{s.n}</span>
                    <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-tight">{s.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={2}>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link to="/estimate" className="inline-flex items-center gap-2 bg-carbon hover:bg-engblue text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 transition-colors">Start Step 01 <ArrowRight size={16} /></Link>
              <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 border border-slate-900/25 hover:border-perfblue font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 transition-colors">Call {BUSINESS.phoneDisplay}</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07 — Why Johnny's */}
      <section className="bg-navy py-16 lg:py-24" aria-labelledby="why-heading">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">07 / Why Johnny's</p>
              <h2 id="why-heading" className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95] text-white">The workshop behind <span className="text-perfblue">your drive.</span></h2>
              <p className="mt-5 text-base leading-relaxed text-mutedtext">A focused automotive workshop in Prince Rupert — built around machining expertise, honest communication and careful workmanship.</p>
            </Reveal>
            <div className="mt-8 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
              {[
                { t: "Precision-focused workmanship", d: "Exacting standards on every component we machine or repair." },
                { t: "Clear communication", d: "Straightforward discussion of your vehicle and requirements." },
                { t: "Attention to detail", d: "Careful inspection and finishing on every job." },
                { t: "Two- & four-wheeler solutions", d: "Motorcycles, scooters, passenger cars and SUVs." },
                { t: "Customer-focused service", d: "A simple, predictable path from enquiry to service." },
              ].map((v, i) => (
                <Reveal key={v.t} delay={(i % 3) as 0 | 1 | 2}>
                  <div className={`bg-navy p-5 ${i === 4 ? "sm:col-span-2" : ""}`}>
                    <p className="font-display text-lg font-bold uppercase text-white leading-tight">{v.t}</p>
                    <p className="mt-1.5 text-sm text-mutedtext leading-relaxed">{v.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={1} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4">
              <img src={MEDIA.precisionTools} alt="Mechanic assembling an engine with precision tools" className="h-[300px] sm:h-[420px] w-full object-cover" loading="lazy" />
              <img src={MEDIA.piston} alt="Gloved hands working on a piston rod" className="mt-10 h-[300px] sm:h-[420px] w-full object-cover" loading="lazy" />
            </div>
            <p className="mt-3 text-xs text-mutedtext">Illustrative photography via Pexels — not a photograph of our workshop.</p>
          </Reveal>
        </div>
      </section>

      {/* 08 — Gallery preview */}
      <section className="bg-carbon py-16 lg:py-24" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">08 / Automotive Gallery</p>
                <h2 id="gallery-heading" className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-none text-white">Inside <span className="text-perfblue">The Craft</span></h2>
              </div>
              <Link to="/gallery" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white border border-white/20 px-5 py-3 hover:border-electric transition-colors">View Gallery <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Reveal className="col-span-2"><img src={MEDIA.motoHero} alt="Mechanic repairing a motorcycle engine" className="h-[260px] sm:h-[340px] w-full object-cover" loading="lazy" /></Reveal>
            <Reveal delay={1}><img src={MEDIA.crankshaft} alt="Crankshaft installation in an engine block" className="h-[260px] sm:h-[340px] w-full object-cover" loading="lazy" /></Reveal>
            <Reveal delay={2}><img src={MEDIA.carHands} alt="Mechanic's hands working on a car engine" className="h-[260px] sm:h-[340px] w-full object-cover" loading="lazy" /></Reveal>
            <Reveal><img src={MEDIA.motoChrome} alt="Chrome motorcycle engine close-up" className="h-[220px] sm:h-[280px] w-full object-cover" loading="lazy" /></Reveal>
            <Reveal delay={1}><img src={MEDIA.cylinderHead} alt="Cylinder head components" className="h-[220px] sm:h-[280px] w-full object-cover" loading="lazy" /></Reveal>
            <Reveal delay={2} className="col-span-2"><img src={MEDIA.carHero} alt="Mechanic performing engine maintenance on a car" className="h-[220px] sm:h-[280px] w-full object-cover" loading="lazy" /></Reveal>
          </div>
          <p className="mt-4 text-xs text-mutedtext">Illustrative photography via Pexels contributors. These images do not depict Johnny's Machine Shop workshop.</p>
        </div>
      </section>

      {/* 09 — FAQ */}
      <section className="bg-arctic text-slate-900 py-16 lg:py-24" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">09 / Questions</p>
              <h2 id="faq-heading" className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">Frequently asked <span className="text-perfblue">questions</span></h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">Can't find your answer? Call us at <a href={BUSINESS.phoneHref} className="font-semibold text-perfblue underline">{BUSINESS.phoneDisplay}</a> and we'll help.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-8"><Faq items={FAQS} light /></div>
        </div>
      </section>

      {/* 10 — Final conversion */}
      <section className="relative overflow-hidden bg-engblue" aria-labelledby="estimate-heading">
        <img src={MEDIA.highPerf} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1E4A]/90 via-[#153E8C]/80 to-[#2878FF]/60" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-blue-200">10 / Request an Estimate</p>
              <h2 id="estimate-heading" className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95] text-white">Your vehicle.<br />Our precision.</h2>
              <p className="mt-5 text-base leading-relaxed text-blue-100">Tell us about your vehicle and the service you need. Share a few details and we'll take it from there — no obligation, just a clear conversation about your requirements.</p>
              <div className="mt-7 flex flex-wrap gap-3 text-sm">
                <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 bg-white text-engblue font-bold uppercase tracking-wider px-6 py-3.5 hover:bg-silverblue transition-colors">Call {BUSINESS.phoneDisplay}</a>
                <Link to="/contact" className="inline-flex items-center gap-2 border border-white/40 text-white font-bold uppercase tracking-wider px-6 py-3.5 hover:border-white transition-colors">Contact Page</Link>
              </div>
              <p className="mt-6 text-xs text-blue-200">{BUSINESS.address} · {BUSINESS.hours}</p>
            </Reveal>
          </div>
          <Reveal delay={1} className="lg:col-span-7">
            <EstimateForm />
          </Reveal>
        </div>
      </section>

      <div className="flex justify-center bg-carbon py-4">
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-mutedtext hover:text-white transition-colors">Back to top <ChevronDown size={14} className="rotate-180" /></a>
      </div>
    </>
  );
}
