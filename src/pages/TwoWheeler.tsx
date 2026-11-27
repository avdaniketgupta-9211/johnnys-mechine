import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bike, Cog, Wrench } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import { MEDIA } from "../data/site";

export default function TwoWheeler() {
  const [tab, setTab] = useState<"motorcycle" | "scooter">("motorcycle");
  return (
    <>
      <PageHero
        eyebrow="Two-Wheeler Services / Motorcycles & Scooters"
        title="Two wheels."
        accent="Total precision."
        desc="Machining and mechanical solutions for motorcycles and scooters — from engine components to precision repair, built for riders who demand more from every ride."
        img={MEDIA.motoHero}
        alt="Mechanic repairing a motorcycle engine in a workshop"
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Two-Wheeler Services" }]}
      />

      {/* Category selector */}
      <section className="bg-carbon py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">Select your <span className="text-perfblue">category</span></h2>
              <div className="flex border border-white/15" role="tablist" aria-label="Vehicle category">
                {(["motorcycle", "scooter"] as const).map((t) => (
                  <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-6 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${tab === t ? "bg-perfblue text-white" : "text-slate-300 hover:text-white"}`}>
                    {t === "motorcycle" ? "Motorcycles" : "Scooters"}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="mt-8 grid lg:grid-cols-12 gap-6 items-stretch">
            <Reveal className="lg:col-span-7">
              <div className="relative h-full min-h-[320px] overflow-hidden">
                <img src={tab === "motorcycle" ? MEDIA.motoEngine : MEDIA.motoCarb} alt={tab === "motorcycle" ? "Detailed view of a motorcycle engine" : "Mechanic fixing a motorcycle carburetor"} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/90 to-transparent" />
                <div className="absolute bottom-0 p-6 sm:p-8">
                  <p className="text-[11px] font-bold tracking-[0.3em] text-electric uppercase">{tab === "motorcycle" ? "Motorcycles" : "Scooters"}</p>
                  <p className="mt-2 font-display text-3xl font-bold uppercase text-white leading-tight">{tab === "motorcycle" ? "Engine work for riders." : "Compact engines, same standards."}</p>
                  <p className="mt-2 max-w-md text-sm text-slate-300 leading-relaxed">{tab === "motorcycle" ? "Machining and component repair for motorcycle engines — inspected and finished to exacting standards." : "Machining and mechanical solutions for scooter engines and components, with the same precision-focused approach."}</p>
                </div>
              </div>
            </Reveal>
            <div className="lg:col-span-5 grid gap-4">
              {[
                { icon: Cog, t: "Engine Machining", d: "Precision machining of motorcycle and scooter engine components." },
                { icon: Wrench, t: "Component Repair", d: "Repair of engine components including cylinder head services." },
                { icon: Bike, t: "Mechanical Solutions", d: "Vehicle-specific mechanical support for two-wheelers." },
              ].map((c, i) => (
                <Reveal key={c.t} delay={(i % 3) as 0 | 1 | 2}>
                  <div className="flex gap-4 border border-white/10 bg-navy p-6 h-full">
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-perfblue text-white"><c.icon size={20} /></span>
                    <div>
                      <p className="font-display text-xl font-bold uppercase text-white">{c.t}</p>
                      <p className="mt-1 text-sm text-mutedtext leading-relaxed">{c.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric composition */}
      <section className="bg-arctic text-slate-900 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <Reveal><img src={MEDIA.motoHands} alt="Mechanic's hands fixing a motorcycle engine" className="h-[280px] w-full object-cover" loading="lazy" /></Reveal>
            <Reveal delay={1}><img src={MEDIA.motoChrome} alt="Chrome motorcycle engine close-up" className="mt-8 h-[280px] w-full object-cover" loading="lazy" /></Reveal>
            <Reveal delay={2} className="col-span-2"><img src={MEDIA.motoDetail} alt="Silver motorcycle engine detail" className="h-[220px] w-full object-cover" loading="lazy" /></Reveal>
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal delay={1}>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">Engine Components</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">Small components.<br /><span className="text-perfblue">Serious standards.</span></h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">Two-wheeler engines demand precision in compact form. We apply the same exacting approach to every component — careful inspection, precise machining and thorough finishing — whether your vehicle is a motorcycle or a scooter.</p>
              <ul className="mt-6 space-y-3 max-w-xl">
                {["Motorcycle engine machining", "Scooter engine machining", "Cylinder head services", "Precision component repair", "Engine reconditioning"].map((s) => (
                  <li key={s} className="flex items-center gap-3 border-b border-slate-300 py-3 font-display text-lg font-semibold uppercase"><span className="h-2 w-2 bg-perfblue shrink-0" /> {s}</li>
                ))}
              </ul>
              <Link to="/estimate?vehicle=motorcycle&service=two-wheeler" className="group mt-8 inline-flex items-center gap-2 bg-carbon text-white font-bold uppercase tracking-[0.1em] text-sm px-7 py-3.5 hover:bg-engblue transition-all hover:gap-3">Request a Two-Wheeler Estimate <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">Get Started</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-[0.95]">Tell us about <span className="text-perfblue">your bike.</span></h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-mutedtext">Share your motorcycle or scooter details and the service you need. We'll discuss your requirements and provide an estimate based on what you share.</p>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-6"><EstimateForm /></Reveal>
        </div>
      </section>
    </>
  );
}
