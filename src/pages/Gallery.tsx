import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { MEDIA, GALLERY } from "../data/site";

const CATS = ["All", "Two-Wheeler", "Four-Wheeler", "Machining"] as const;

export default function Gallery() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const filtered = GALLERY.filter((g) => cat === "All" || g.cat === cat);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((v) => (v === null ? v : (v + 1) % filtered.length));
      if (e.key === "ArrowLeft") setLightbox((v) => (v === null ? v : (v - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, filtered.length]);

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  const spanCls = (span: string) =>
    span === "wide" ? "col-span-2" : span === "tall" ? "row-span-2" : "";

  return (
    <>
      <PageHero
        eyebrow="Gallery / Automotive Craft"
        title="Inside"
        accent="the craft."
        desc="A curated look at motorcycle and car engine work, precision components and workshop craft. All photography is illustrative imagery via Pexels."
        img={MEDIA.motoSuzuki}
        alt="Mechanic repairing a motorcycle in a garage"
        crumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}
      />

      <section className="bg-carbon py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter gallery by category">
              <Filter size={16} className="text-electric mr-1" />
              {CATS.map((c) => (
                <button key={c} type="button" onClick={() => { setCat(c); setLightbox(null); }} aria-pressed={cat === c} className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${cat === c ? "bg-perfblue text-white" : "border border-white/15 text-slate-300 hover:border-electric hover:text-white"}`}>
                  {c}
                </button>
              ))}
              <span className="ml-auto text-xs text-mutedtext">{filtered.length} images</span>
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="mt-12 border border-dashed border-white/15 py-20 text-center">
              <p className="font-display text-2xl font-bold uppercase text-white">No images in this category</p>
              <p className="mt-2 text-sm text-mutedtext">Try a different filter to see more of the craft.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[180px] sm:auto-rows-[220px]">
              {filtered.map((g, i) => (
                <Reveal key={g.src} delay={(i % 4) as 0 | 1 | 2 | 3} className={spanCls(g.span)}>
                  <button type="button" onClick={() => setLightbox(i)} className="group relative block h-full w-full overflow-hidden text-left" aria-label={`View image: ${g.alt}`}>
                    <img src={g.src} alt={g.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 inset-x-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-electric">{g.cat}</p>
                      <p className="text-xs text-white mt-1 leading-snug">{g.alt}</p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
          <p className="mt-6 text-xs text-mutedtext">Illustrative photography via Pexels contributors. These images do not depict Johnny's Machine Shop workshop. Click any image to view it larger — use arrow keys to navigate, Esc to close.</p>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-label="Image viewer">
          <button type="button" onClick={() => setLightbox(null)} aria-label="Close viewer" className="absolute top-4 right-4 grid h-11 w-11 place-items-center border border-white/20 text-white hover:border-electric"><X size={20} /></button>
          <button type="button" onClick={() => setLightbox((lightbox - 1 + filtered.length) % filtered.length)} aria-label="Previous image" className="absolute left-3 sm:left-6 grid h-11 w-11 place-items-center border border-white/20 text-white hover:border-electric"><ChevronLeft size={20} /></button>
          <button type="button" onClick={() => setLightbox((lightbox + 1) % filtered.length)} aria-label="Next image" className="absolute right-3 sm:right-6 grid h-11 w-11 place-items-center border border-white/20 text-white hover:border-electric"><ChevronRight size={20} /></button>
          <figure className="fade-up max-w-4xl w-full">
            <img src={filtered[lightbox].src} alt={filtered[lightbox].alt} className="max-h-[75vh] w-full object-contain" />
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-300">
              <span>{filtered[lightbox].alt}</span>
              <span className="text-xs text-mutedtext">{filtered[lightbox].cat} · {filtered[lightbox].credit} · {lightbox + 1} / {filtered.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
