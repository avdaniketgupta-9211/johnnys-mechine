import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Send, Loader2, CheckCircle2, AlertTriangle, Phone, Mail, Camera } from "lucide-react";
import { BUSINESS } from "../data/site";

type Status = "idle" | "loading" | "error" | "ready";

export default function EstimateForm({ compact = false }: { compact?: boolean }) {
  const [params] = useSearchParams();
  const initialVehicle = params.get("vehicle") || "";
  const initialService = params.get("service") || "";

  const [form, setForm] = useState({
    name: "", phone: "", email: "", help: "",
    vehicleType: initialVehicle, make: "", model: "", year: "", service: initialService,
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);

  const showVehicleDetails = form.vehicleType !== "" && form.vehicleType !== "unsure";
  const showService = form.vehicleType !== "";

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Estimate request — ${form.name || "New enquiry"} (${form.vehicleType || "Vehicle TBC"})`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "—"}\nHow can we help: ${form.help}\nVehicle type: ${form.vehicleType || "—"}\nMake: ${form.make || "—"}\nModel: ${form.model || "—"}\nYear: ${form.year || "—"}\nRequired service: ${form.service || "—"}\nPhoto attached: ${photo ? photo.name : "No"}`
    );
    return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  }, [form, photo]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a valid phone number (at least 10 digits).";
    if (!form.help.trim()) e.help = "Please tell us how we can help.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setTouched(true);
    if (!validate()) return;
    setStatus("loading");
    // Attempt real submission to configured endpoint if present; otherwise surface honest state.
    const endpoint = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_ESTIMATE_ENDPOINT;
    try {
      if (!endpoint) throw new Error("NO_ENDPOINT");
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append("photo", photo);
      const res = await fetch(endpoint, { method: "POST", body: fd });
      if (!res.ok) throw new Error("SUBMIT_FAILED");
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  };

  const inputCls = (hasErr: boolean) =>
    `w-full bg-white border ${hasErr ? "border-red-400" : "border-slate-300"} px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-perfblue focus:ring-2 focus:ring-perfblue/20 outline-none transition`;

  return (
    <div className="bg-white text-slate-900 shadow-[0_30px_80px_rgba(8,12,20,0.35)]">
      <div className="border-b border-slate-200 px-6 sm:px-8 py-5 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-perfblue">Request an Estimate</p>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide mt-1">Tell us about your vehicle</h2>
        </div>
        <img src="/logo.png" alt="Johnny's Machine Shop logo" className="hidden sm:block h-11 w-auto object-contain" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="px-6 sm:px-8 py-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ef-name" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Name *</label>
            <input id="ef-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls(!!errors.name)} placeholder="Your full name" autoComplete="name" />
            {touched && errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="ef-phone" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Phone *</label>
            <input id="ef-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls(!!errors.phone)} placeholder="(250) 000-0000" autoComplete="tel" />
            {touched && errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="ef-email" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Email <span className="normal-case font-medium text-slate-500">(optional)</span></label>
          <input id="ef-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls(!!errors.email)} placeholder="you@example.com" autoComplete="email" />
          {touched && errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="ef-help" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">How can we help you? *</label>
          <textarea id="ef-help" rows={3} value={form.help} onChange={(e) => setForm({ ...form, help: e.target.value })} className={inputCls(!!errors.help)} placeholder="Describe your vehicle and what you need help with…" />
          {touched && errors.help && <p className="text-xs text-red-600 mt-1">{errors.help}</p>}
        </div>

        <div>
          <label htmlFor="ef-vtype" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Vehicle type</label>
          <select id="ef-vtype" value={form.vehicleType} onChange={(e) => setForm({ ...form, vehicleType: e.target.value })} className={inputCls(false)}>
            <option value="">Select vehicle type…</option>
            <option value="motorcycle">Motorcycle</option>
            <option value="scooter">Scooter</option>
            <option value="passenger-car">Passenger car</option>
            <option value="suv">SUV</option>
            <option value="unsure">Not sure</option>
          </select>
        </div>

        {showVehicleDetails && (
          <div className="fade-up grid sm:grid-cols-3 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div>
              <label htmlFor="ef-make" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Make</label>
              <input id="ef-make" value={form.make} onChange={(e) => setForm({ ...form, make: e.target.value })} className={inputCls(false)} placeholder="e.g. Yamaha" />
            </div>
            <div>
              <label htmlFor="ef-model" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Model</label>
              <input id="ef-model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className={inputCls(false)} placeholder="e.g. MT-07" />
            </div>
            <div>
              <label htmlFor="ef-year" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Year</label>
              <input id="ef-year" inputMode="numeric" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className={inputCls(false)} placeholder="e.g. 2021" />
            </div>
          </div>
        )}

        {showService && (
          <div className="fade-up">
            <label htmlFor="ef-service" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Required service</label>
            <select id="ef-service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className={inputCls(false)}>
              <option value="">Select a service…</option>
              <option value="two-wheeler">Two-Wheeler Services</option>
              <option value="four-wheeler">Four-Wheeler Services</option>
              <option value="engine-machining">Engine Machining</option>
              <option value="engine-reconditioning">Engine Reconditioning</option>
              <option value="component-repair">Component Repair</option>
              <option value="cylinder-head">Cylinder Head Services</option>
              <option value="other">Other / Not sure</option>
            </select>
          </div>
        )}

        <div>
          <label htmlFor="ef-photo" className="block text-xs font-bold tracking-wider uppercase text-slate-700 mb-1.5">Vehicle photograph <span className="normal-case font-medium text-slate-500">(optional)</span></label>
          <label htmlFor="ef-photo" className="flex cursor-pointer items-center gap-3 border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 hover:border-perfblue transition-colors">
            <Camera size={18} className="text-perfblue shrink-0" />
            <span className="truncate">{photo ? photo.name : "Upload a photo of your vehicle (JPG, PNG)"}</span>
          </label>
          <input id="ef-photo" type="file" accept="image/*" className="sr-only" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
        </div>

        {status === "error" && (
          <div className="fade-up flex gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900" role="alert">
            <AlertTriangle size={18} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Direct online submission is not connected yet.</p>
              <p className="mt-1">Your details are complete and validated. Send them now via your email app, or call us and we will take your enquiry over the phone.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={mailto} className="inline-flex items-center gap-2 bg-carbon text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5"><Mail size={14} /> Send via email app</a>
                <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 bg-perfblue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5"><Phone size={14} /> Call {BUSINESS.phoneDisplay}</a>
              </div>
            </div>
          </div>
        )}

        {status === "ready" && (
          <div className="fade-up flex gap-3 rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900" role="status">
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            <p><span className="font-semibold">Thank you — your request has been sent.</span> We will be in touch shortly to discuss your vehicle.</p>
          </div>
        )}

        <button type="submit" disabled={status === "loading"} className="flex w-full items-center justify-center gap-2 bg-perfblue hover:bg-engblue disabled:opacity-60 text-white font-bold uppercase tracking-[0.12em] text-sm py-4 transition-colors">
          {status === "loading" ? <><Loader2 size={17} className="animate-spin" /> Sending…</> : <><Send size={16} /> Submit Estimate Request</>}
        </button>
        <p className="text-xs text-slate-500 text-center leading-relaxed">
          Prefer to talk? Call <a href={BUSINESS.phoneHref} className="font-semibold text-perfblue underline">{BUSINESS.phoneDisplay}</a> · {BUSINESS.hours}. {!compact && <Link to="/contact" className="underline">Visit Contact page</Link>}
        </p>
      </form>
    </div>
  );
}
