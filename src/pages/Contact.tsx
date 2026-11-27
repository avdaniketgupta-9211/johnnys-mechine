import { MapPin, Phone, Clock, ArrowUpRight, Printer, Mail } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import Faq from "../components/Faq";
import { MEDIA, BUSINESS, FAQS } from "../data/site";

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact / Prince Rupert, BC"
        title="Talk to"
        accent="the workshop."
        desc="Call us, visit us, or send an estimate request. We are happy to discuss your vehicle and requirements directly."
        img={MEDIA.carGarage}
        alt="Mechanic working on an engine in a garage"
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="bg-carbon py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <a href={BUSINESS.phoneHref} className="flex items-center gap-4 border border-white/10 bg-navy p-6 hover:border-perfblue transition-colors group">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-perfblue text-white"><Phone size={20} /></span>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-electric">Call Us</p>
                  <p className="font-display text-2xl font-bold text-white mt-0.5">{BUSINESS.phoneDisplay}</p>
                  <p className="text-xs text-mutedtext mt-0.5">Tap to call · Fax {BUSINESS.fax}</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={1}>
              <a href={BUSINESS.emailHref} className="flex items-center gap-4 border border-white/10 bg-navy p-6 hover:border-perfblue transition-colors group">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-perfblue text-white"><Mail size={20} /></span>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-electric">Email Us</p>
                  <p className="font-display text-2xl font-bold text-white mt-0.5 break-all">{BUSINESS.email}</p>
                  <p className="text-xs text-mutedtext mt-0.5">Send us your enquiry anytime</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={2}>
              <div className="border border-white/10 bg-navy p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center bg-perfblue text-white"><MapPin size={20} /></span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-electric">Visit Us</p>
                    <p className="text-base font-semibold text-white mt-1 leading-relaxed">{BUSINESS.address}</p>
                    <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-white transition-colors">Get directions <ArrowUpRight size={14} /></a>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="border border-white/10 bg-navy p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center bg-perfblue text-white"><Clock size={20} /></span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-electric">Business Hours</p>
                    <p className="text-base font-semibold text-white mt-1">{BUSINESS.hours}</p>
                    <p className="text-xs text-mutedtext mt-1">{BUSINESS.hoursNote}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-mutedtext"><Printer size={13} /> Fax: {BUSINESS.fax}</p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={4}>
              <div className="overflow-hidden border border-white/10">
                <iframe title="Map — Johnny's Machine Shop, 8 Cow Bay Rd, Prince Rupert, BC" src={BUSINESS.mapsEmbed} className="h-[280px] w-full grayscale-[30%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </Reveal>
          </div>
          <Reveal delay={1} className="lg:col-span-7">
            <EstimateForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-arctic text-slate-900 py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-perfblue">Questions</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95]">Before you <span className="text-perfblue">call.</span></h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8"><Faq items={FAQS.slice(0, 4)} light /></div>
        </div>
      </section>
    </>
  );
}
