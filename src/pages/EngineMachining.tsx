import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import { MEDIA } from "../data/site";

const SPECS = [
  { n: "01", t: "Pistons & Rods", d: "Inspection and precision machining of pistons and connecting rods for two- and four-wheeler engines." },
  { n: "02", t: "Crankshafts", d: "Careful machining and finishing of crankshafts to restore precise function." },
  { n: "03", t: "Engine Blocks", d: "Precision work on engine blocks, prepared and finished to exacting standards." },
  { n: "04", t: "Cylinder Heads", d: "Machining and servicing of cylinder heads, including valve and spring components." },
  { n: "05", t: "Camshafts", d: "Inspection and machining of camshafts and related valvetrain components." },
  { n: "06", t: "Precision Finishing", d: "Thorough finishing and inspection of every machined component before return." },
];

export default function EngineMachining() {
  return (
    <>
      <PageHero
        eyebrow="Engine Machining / Precision Engineering"
        title="Machined to"
        accent="micron standards."
        desc="Precision machining of pistons, crankshafts, engine blocks, cylinder heads and camshafts — component-focused work for motorcycles, scooters, cars and SUVs."
        img={MEDIA.crankshaft}
        alt="Mechanic installing a crankshaft in an engine block"
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Engine Machining" }]}
      />

      {/* Macro strip */}
      <section className="bg-carbon py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[MEDIA.piston, MEDIA.camshaft, MEDIA.valveSprings, MEDIA.cylinderHead].map((src, i) => (
              <Reveal key={src} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <img src={src} alt={["Piston rod work in a workshop", "Camshaft inside an engine block", "Camshaft and valve springs", "Cylinder head components"][i]} className="h-[200px] sm:h-[260px] w-full object-cover" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-arctic text-slate-900 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">Technical Editorial</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">Where precision<br /><span className="text-perfblue">meets metal.</span></h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">Engine machining is the heart of what we do. Every component — from a piston to a crankshaft — is inspected, machined and finished with exacting care. We work on components for both two-wheeler and four-wheeler engines, applying the same standard regardless of size.</p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">If you have a component that needs machining, tell us about your vehicle and the part in question. We'll discuss your requirements and provide an estimate based on the information you share.</p>
              <Link to="/estimate?service=engine-machining" className="group mt-7 inline-flex items-center gap-2 bg-carbon text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 hover:bg-engblue transition-all hover:gap-3">Request Machining <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {SPECS.map((s, i) => (
                <Reveal key={s.n} delay={Math.min(i, 3) as 0 | 1 | 2 | 3}>
                  <div className="group flex gap-5 py-6 hover:bg-white transition-colors px-2">
                    <span className="font-display text-2xl font-bold text-perfblue shrink-0">{s.n}</span>
                    <div>
                      <p className="font-display text-2xl font-bold uppercase leading-tight">{s.t}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-carbon py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <img src={MEDIA.precisionTools} alt="Mechanic assembling an engine with precision tools" className="h-[320px] sm:h-[420px] w-full object-cover" loading="lazy" />
            <p className="mt-2 text-xs text-mutedtext">Illustrative photography via Pexels.</p>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-6"><EstimateForm /></Reveal>
        </div>
      </section>
    </>
  );
}
