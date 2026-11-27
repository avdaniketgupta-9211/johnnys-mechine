import { Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import EstimateForm from "../components/EstimateForm";
import { MEDIA, BUSINESS } from "../data/site";

export default function Estimate() {
  return (
    <>
      <PageHero
        eyebrow="Request an Estimate / No Obligation"
        title="Your vehicle."
        accent="Our precision."
        desc="Tell us about your vehicle and the service you need. Share a few details and we'll discuss your requirements and provide an estimate based on what you share."
        img={MEDIA.motoHold}
        alt="Person holding a motorcycle engine"
        crumbs={[{ label: "Home", to: "/" }, { label: "Request an Estimate" }]}
      />

      <section className="bg-carbon py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.34em] uppercase text-electric">How It Works</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-[0.95]">Four steps to <span className="text-perfblue">your estimate.</span></h2>
            </Reveal>
            <div className="mt-8 space-y-0">
              {[
                { n: "01", t: "Tell us about your vehicle", d: "Vehicle type, make, model, year and what you need help with." },
                { n: "02", t: "Discuss your requirements", d: "We talk through your vehicle and the service you need." },
                { n: "03", t: "Receive an estimate", d: "An estimate based on the information you provided." },
                { n: "04", t: "Arrange your service", d: "Confirm and we will arrange the work with you." },
              ].map((s, i) => (
                <Reveal key={s.n} delay={(i % 4) as 0 | 1 | 2 | 3}>
                  <div className="flex gap-5 border-b border-white/10 py-5">
                    <span className="font-display text-2xl font-bold text-perfblue shrink-0">{s.n}</span>
                    <div>
                      <p className="font-display text-xl font-bold uppercase text-white">{s.t}</p>
                      <p className="mt-1 text-sm text-mutedtext leading-relaxed">{s.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={2}>
              <div className="mt-8 space-y-3 border border-white/10 bg-navy p-6">
                <p className="flex items-center gap-3 text-sm text-slate-200"><Phone size={16} className="text-electric shrink-0" /> Prefer to talk? <a href={BUSINESS.phoneHref} className="font-bold text-white underline">{BUSINESS.phoneDisplay}</a></p>
                <p className="flex items-center gap-3 text-sm text-slate-200"><MapPin size={16} className="text-electric shrink-0" /> {BUSINESS.addressShort}</p>
                <p className="flex items-center gap-3 text-sm text-slate-200"><Clock size={16} className="text-electric shrink-0" /> {BUSINESS.hours}</p>
                <p className="flex items-start gap-3 text-xs text-mutedtext leading-relaxed"><CheckCircle2 size={15} className="text-electric shrink-0 mt-0.5" /> Your details are used only to respond to your enquiry. We never share your information.</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={1} className="lg:col-span-7">
            <EstimateForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
