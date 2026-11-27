import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Clock, Mail } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { MEDIA, BUSINESS } from "../data/site";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us / Prince Rupert, BC"
        title="Every component."
        accent="Every detail."
        desc="Johnny's Machine Shop Ltd. is an automotive machining and mechanical solutions workshop serving riders and drivers across Prince Rupert and the surrounding region."
        img={MEDIA.workshopInterior}
        alt="Interior of a modern automotive workshop"
        crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
      />

      <section className="bg-arctic text-slate-900 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">Our Story</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">Built on precision,<br /><span className="text-perfblue">driven by care.</span></h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 max-w-2xl">
                <p>Located at 8 Cow Bay Rd in Prince Rupert, British Columbia, Johnny's Machine Shop Ltd. focuses exclusively on two-wheelers — motorcycles and scooters — and four-wheelers — passenger cars and SUVs. Our work centres on automotive machining, engine component repair, engine reconditioning and precision component repair.</p>
                <p>We believe good mechanical work starts with good communication. When you contact us, we take the time to understand your vehicle and your requirements, discuss the service you need, and provide an estimate based on the information you share. No jargon, no pressure — just a clear path from enquiry to service.</p>
                <p>Every component we handle is treated with the same standard: careful inspection, exacting workmanship and attention to detail. Whether it is a motorcycle engine, a scooter component or a passenger car engine, precision is the foundation of everything we do.</p>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="mt-10 grid sm:grid-cols-3 gap-px bg-slate-300 border border-slate-300">
                {[
                  { t: "Precision-focused", d: "Exacting standards on every job." },
                  { t: "Clear communication", d: "Honest discussion of your requirements." },
                  { t: "Customer-first", d: "A simple, predictable service journey." },
                ].map((v) => (
                  <div key={v.t} className="bg-white p-6">
                    <p className="font-display text-xl font-bold uppercase">{v.t}</p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{v.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <Reveal delay={1}>
              <img src={MEDIA.motoExam} alt="Mechanic examining a motorcycle in a workshop" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </Reveal>
            <Reveal delay={2}>
              <img src={MEDIA.carGarage} alt="Mechanic working on an engine in a garage" className="aspect-[16/10] w-full object-cover" loading="lazy" />
              <p className="mt-2 text-xs text-slate-500">Illustrative photography via Pexels.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-carbon py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">What We Do</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white">Focused. <span className="text-perfblue">Specialized.</span></h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n: "01", t: "Automotive Machining", d: "Precision machining for engine components.", to: "/services/engine-machining" },
              { n: "02", t: "Engine Reconditioning", d: "Reconditioning for two- and four-wheelers.", to: "/services/engine-reconditioning" },
              { n: "03", t: "Component Repair", d: "Precision repair including cylinder heads.", to: "/services/component-repair" },
              { n: "04", t: "Mechanical Solutions", d: "Vehicle-specific mechanical support.", to: "/services" },
            ].map((c, i) => (
              <Reveal key={c.n} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <Link to={c.to} className="group block border border-white/10 bg-navy p-6 hover:border-perfblue transition-colors h-full">
                  <p className="font-display text-sm font-bold text-electric">{c.n}</p>
                  <p className="mt-3 font-display text-2xl font-bold uppercase text-white leading-tight">{c.t}</p>
                  <p className="mt-2 text-sm text-mutedtext leading-relaxed">{c.d}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">Explore <ArrowRight size={14} className="text-electric transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={2}>
            <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-4 border border-white/10 bg-navy p-6 sm:p-8">
              <p className="flex gap-3 text-sm text-slate-200"><MapPin size={18} className="shrink-0 text-electric" /> {BUSINESS.address}</p>
              <p className="flex gap-3 text-sm text-slate-200"><Clock size={18} className="shrink-0 text-electric" /> {BUSINESS.hours}</p>
              <p className="flex gap-3 text-sm text-slate-200"><Phone size={18} className="shrink-0 text-electric" /> <a href={BUSINESS.phoneHref} className="hover:text-white underline">{BUSINESS.phoneDisplay}</a></p>
              <p className="flex gap-3 text-sm text-slate-200"><Mail size={18} className="shrink-0 text-electric" /> <a href={BUSINESS.emailHref} className="hover:text-white underline break-all">{BUSINESS.email}</a></p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
