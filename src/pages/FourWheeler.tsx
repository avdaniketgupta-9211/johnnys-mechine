import { Link } from "react-router-dom";
import { ArrowRight, Car, Cog, Wrench } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import { MEDIA } from "../data/site";

export default function FourWheeler() {
  return (
    <>
      <PageHero
        eyebrow="Four-Wheeler Services / Cars & SUVs"
        title="Four wheels."
        accent="Engineered precision."
        desc="Machining and mechanical solutions for passenger cars and SUVs — detailed service explanations and precision workmanship for the vehicles you rely on every day."
        img={MEDIA.carHero}
        alt="Mechanic performing engine maintenance on a passenger car"
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Four-Wheeler Services" }]}
      />

      {/* Wide photography band */}
      <section className="bg-carbon">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {[MEDIA.carEngine, MEDIA.carHoist, MEDIA.carHands, MEDIA.carTable].map((src, i) => (
            <Reveal key={src} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <img src={src} alt={["Mechanic repairing a car engine", "Car engine hoisted in a workshop", "Mechanic's hands working on a car engine", "Engine on a workshop table"][i]} className="h-[220px] sm:h-[300px] w-full object-cover" loading="lazy" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-arctic text-slate-900 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">Passenger Cars & SUVs</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">Detailed services,<br /><span className="text-perfblue">clear explanations.</span></h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {[
              { icon: Cog, t: "Engine Machining", d: "Precision machining of car and SUV engine components — blocks, crankshafts, pistons and cylinder heads — finished to exacting tolerances.", points: ["Engine component machining", "Cylinder head services", "Precision finishing"] },
              { icon: Wrench, t: "Component Repair", d: "Targeted repair of engine components to restore function and reliability, with careful inspection before and after.", points: ["Component inspection", "Precision repair", "Thorough finishing"] },
              { icon: Car, t: "Mechanical Solutions", d: "Vehicle-specific mechanical support for passenger cars and SUVs, discussed clearly with you before work begins.", points: ["Car & SUV expertise", "Clear communication", "Estimate before service"] },
            ].map((c, i) => (
              <Reveal key={c.t} delay={(i % 3) as 0 | 1 | 2}>
                <div className="flex h-full flex-col border border-slate-300 bg-white p-7">
                  <span className="grid h-12 w-12 place-items-center bg-carbon text-white"><c.icon size={22} /></span>
                  <p className="mt-5 font-display text-2xl font-bold uppercase leading-tight">{c.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">{c.d}</p>
                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4">
                    {c.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm font-medium text-slate-700"><span className="h-1.5 w-1.5 bg-perfblue" /> {p}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={2}>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 bg-carbon text-white p-6 sm:p-8">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold uppercase">Ready to discuss your vehicle?</p>
                <p className="text-sm text-slate-300 mt-1">Share your car or SUV details and we'll provide an estimate based on your requirements.</p>
              </div>
              <Link to="/estimate?vehicle=passenger-car&service=four-wheeler" className="inline-flex items-center gap-2 bg-perfblue hover:bg-engblue text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 transition-all hover:gap-3">Request an Estimate <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">Get Started</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-[0.95]">Tell us about <span className="text-perfblue">your car.</span></h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-mutedtext">Share your passenger car or SUV details and the service you need. We'll discuss your requirements and provide an estimate based on what you share.</p>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-6"><EstimateForm /></Reveal>
        </div>
      </section>
    </>
  );
}
