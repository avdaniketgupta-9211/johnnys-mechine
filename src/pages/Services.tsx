import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import { MEDIA, SERVICES } from "../data/site";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="All Services / Automotive Machining"
        title="Services built"
        accent="around precision."
        desc="Automotive machining, engine reconditioning and precision component repair for motorcycles, scooters, passenger cars and SUVs."
        img={MEDIA.engineDetail}
        alt="Detailed view of engine components"
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      />

      <section className="bg-carbon py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">Service Directory</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white">Choose your <span className="text-perfblue">service.</span></h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) as 0 | 1 | 2}>
                <Link to={s.path} className="group relative block h-[340px] overflow-hidden">
                  <img src={s.img} alt={s.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/35 to-transparent" />
                  <div className="absolute bottom-0 p-6 w-full">
                    <p className="text-[11px] font-bold tracking-[0.3em] text-electric">0{i + 1} / {s.short.toUpperCase()}</p>
                    <p className="mt-2 font-display text-3xl font-bold uppercase text-white leading-none">{s.title}</p>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{s.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">Explore service <ArrowUpRight size={15} className="text-electric" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={2}>
              <div className="flex h-[340px] flex-col justify-between bg-perfblue p-6">
                <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-blue-200">Not sure where to start?</p>
                <div>
                  <p className="font-display text-3xl font-bold uppercase text-white leading-tight">Tell us about your vehicle.</p>
                  <p className="mt-2 text-sm text-blue-100 leading-relaxed">Request an estimate and we'll discuss your requirements directly.</p>
                  <Link to="/estimate" className="mt-5 inline-flex items-center gap-2 bg-white text-engblue font-bold uppercase tracking-wider text-sm px-6 py-3.5 hover:bg-silverblue transition-colors">Request an Estimate <ArrowRight size={15} /></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-arctic text-slate-900 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">How It Works</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">From enquiry<br />to <span className="text-perfblue">service.</span></h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">Every job starts with a conversation. Tell us about your vehicle, discuss your requirements, receive an estimate, then arrange your service. Simple, predictable, and built around your schedule.</p>
              <div className="mt-8 space-y-0 border-t border-slate-300">
                {["Tell us about your vehicle", "Discuss your requirements", "Receive an estimate", "Arrange your service"].map((s, i) => (
                  <div key={s} className="flex items-center gap-4 border-b border-slate-300 py-4">
                    <span className="font-display text-lg font-bold text-perfblue">0{i + 1}</span>
                    <span className="font-display text-xl font-semibold uppercase">{s}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={1} className="lg:col-span-7"><EstimateForm /></Reveal>
        </div>
      </section>
    </>
  );
}
