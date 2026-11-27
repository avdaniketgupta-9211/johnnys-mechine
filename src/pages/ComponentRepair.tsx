import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Cog, Search } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import { MEDIA } from "../data/site";

export default function ComponentRepair() {
  return (
    <>
      <PageHero
        eyebrow="Component Repair / Precision Repair"
        title="Component repair,"
        accent="done properly."
        desc="Precision component repair and cylinder head services for motorcycles, scooters, passenger cars and SUVs — focused repair that restores function with exacting care."
        img={MEDIA.cylinderHead}
        alt="Cylinder head and engine components close-up"
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Component Repair" }]}
      />

      <section className="bg-carbon py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Reveal>
              <div className="border border-white/10 bg-navy p-7">
                <span className="grid h-12 w-12 place-items-center bg-perfblue text-white"><Search size={22} /></span>
                <p className="mt-4 font-display text-2xl font-bold uppercase text-white">Inspect</p>
                <p className="mt-2 text-sm leading-relaxed text-mutedtext">Every component is carefully inspected to understand its condition and repair requirements.</p>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="border border-white/10 bg-navy p-7">
                <span className="grid h-12 w-12 place-items-center bg-perfblue text-white"><Wrench size={22} /></span>
                <p className="mt-4 font-display text-2xl font-bold uppercase text-white">Repair</p>
                <p className="mt-2 text-sm leading-relaxed text-mutedtext">Precision repair work restores components to reliable function, with machining where required.</p>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="border border-white/10 bg-navy p-7">
                <span className="grid h-12 w-12 place-items-center bg-perfblue text-white"><Cog size={22} /></span>
                <p className="mt-4 font-display text-2xl font-bold uppercase text-white">Finish</p>
                <p className="mt-2 text-sm leading-relaxed text-mutedtext">Thorough finishing and final inspection ensure every repaired component meets our standard.</p>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">Cylinder Head Services</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-[0.95]">Heads, valves<br />& <span className="text-perfblue">everything between.</span></h2>
            </Reveal>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <Reveal><img src={MEDIA.valveSprings} alt="Engine camshaft and valve springs" className="h-[260px] w-full object-cover" loading="lazy" /></Reveal>
              <Reveal delay={1}><img src={MEDIA.piston} alt="Gloved hands working on a piston rod" className="h-[260px] w-full object-cover" loading="lazy" /></Reveal>
            </div>
            <Reveal delay={1}>
              <div className="mt-4 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
                {[
                  { t: "Cylinder Head Services", d: "Machining and servicing of cylinder heads for two- and four-wheeler engines." },
                  { t: "Valvetrain Components", d: "Inspection and repair of valves, springs and related components." },
                  { t: "Engine Components", d: "Precision repair of pistons, rods and other engine components." },
                  { t: "Two- & Four-Wheeler", d: "Component repair for motorcycles, scooters, cars and SUVs." },
                ].map((c) => (
                  <div key={c.t} className="bg-navy p-6">
                    <p className="font-display text-xl font-bold uppercase text-white">{c.t}</p>
                    <p className="mt-1.5 text-sm text-mutedtext leading-relaxed">{c.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-arctic text-slate-900 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">Get Started</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">Describe your <span className="text-perfblue">component.</span></h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">Tell us about your vehicle and the component you need repaired. We'll discuss your requirements and provide an estimate based on the information you share.</p>
              <Link to="/estimate?service=component-repair" className="group mt-7 inline-flex items-center gap-2 bg-carbon text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 hover:bg-engblue transition-all hover:gap-3">Request Component Repair <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
          <Reveal delay={1} className="lg:col-span-7"><EstimateForm /></Reveal>
        </div>
      </section>
    </>
  );
}
