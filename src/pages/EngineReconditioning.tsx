import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw, Cog, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import { MEDIA } from "../data/site";

export default function EngineReconditioning() {
  return (
    <>
      <PageHero
        eyebrow="Engine Reconditioning / Restore & Renew"
        title="Reconditioned."
        accent="Ready to run."
        desc="Engine reconditioning for motorcycles, scooters, passenger cars and SUVs — a systematic process that brings worn engines back to reliable service."
        img={MEDIA.engineBlock}
        alt="Engine block assembly in a workshop"
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Engine Reconditioning" }]}
      />

      <section className="bg-carbon py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">The Process</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white">A systematic path<br />to <span className="text-perfblue">reliable service.</span></h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {[
              { icon: RefreshCw, n: "01", t: "Assessment", d: "We assess your engine and components to understand their condition and what reconditioning requires." },
              { icon: Cog, n: "02", t: "Machining & Repair", d: "Components are machined and repaired to precise standards as part of the reconditioning process." },
              { icon: ShieldCheck, n: "03", t: "Finishing & Inspection", d: "Every reconditioned component is finished and inspected before it is ready for service." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={(i % 3) as 0 | 1 | 2}>
                <div className="relative border border-white/10 bg-navy p-7 h-full overflow-hidden">
                  <span className="absolute -top-3 right-4 font-display text-7xl font-bold text-white/5 select-none">{s.n}</span>
                  <span className="grid h-12 w-12 place-items-center bg-perfblue text-white"><s.icon size={22} /></span>
                  <p className="mt-5 font-display text-2xl font-bold uppercase text-white">{s.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mutedtext">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-arctic text-slate-900 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <img src={MEDIA.camshaft} alt="Camshaft inside an engine block" className="h-[280px] w-full object-cover" loading="lazy" />
              <img src={MEDIA.valveSprings} alt="Engine camshaft and valve springs" className="mt-8 h-[280px] w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal delay={1}>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">Two- & Four-Wheelers</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">Reconditioning for<br /><span className="text-perfblue">every engine we serve.</span></h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">From motorcycle and scooter engines to passenger car and SUV engines, our reconditioning process follows the same disciplined standard: assess, machine, repair, finish and inspect. Tell us about your vehicle and we'll discuss what reconditioning means for your engine.</p>
              <ul className="mt-6 space-y-3">
                {["Motorcycle & scooter engines", "Passenger car & SUV engines", "Component machining included", "Inspection at every stage"].map((s) => (
                  <li key={s} className="flex items-center gap-3 border-b border-slate-300 py-3 font-display text-lg font-semibold uppercase"><span className="h-2 w-2 bg-perfblue shrink-0" /> {s}</li>
                ))}
              </ul>
              <Link to="/estimate?service=engine-reconditioning" className="group mt-8 inline-flex items-center gap-2 bg-carbon text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 hover:bg-engblue transition-all hover:gap-3">Request Reconditioning <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">Get Started</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-[0.95]">Discuss your <span className="text-perfblue">engine.</span></h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-mutedtext">Share your vehicle details and what you need. We'll discuss your requirements and provide an estimate based on the information you share.</p>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-6"><EstimateForm /></Reveal>
        </div>
      </section>
    </>
  );
}
