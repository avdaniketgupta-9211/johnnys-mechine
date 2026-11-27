import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { BUSINESS } from "../data/site";

type Msg = { from: "bot" | "user"; text: string };

const QUICK = ["What services do you offer?", "Where are you located?", "How do I get an estimate?", "What vehicles do you work on?"];

function botReply(input: string): string {
  const t = input.toLowerCase();
  if (t.includes("service") || t.includes("offer") || t.includes("do you do")) return "We offer automotive machining, engine component repair, engine reconditioning, cylinder head services and precision component repair — for motorcycles, scooters, passenger cars and SUVs. See the Services menu for details on each.";
  if (t.includes("where") || t.includes("location") || t.includes("address") || t.includes("prince rupert")) return `We're at ${BUSINESS.address}. You can find directions on our Contact page.`;
  if (t.includes("estimate") || t.includes("quote") || t.includes("price") || t.includes("cost")) return "You can request an estimate using our online form — it takes about a minute. I can't provide prices here, but if you share your vehicle details we'll discuss your requirements directly. Would you like to go to the estimate form?";
  if (t.includes("vehicle") || t.includes("motorcycle") || t.includes("scooter") || t.includes("car") || t.includes("suv")) return "We work exclusively on two-wheelers (motorcycles and scooters) and four-wheelers (passenger cars and SUVs). Which type is your vehicle?";
  if (t.includes("hour") || t.includes("open") || t.includes("time")) return `Our hours are ${BUSINESS.hours}. Please call ahead to confirm availability for your vehicle.`;
  if (t.includes("phone") || t.includes("call") || t.includes("contact") || t.includes("email")) return `You can reach us at ${BUSINESS.phoneDisplay} or ${BUSINESS.email}. Tap Call Now below or use the Contact page to get in touch.`;
  if (t.includes("hello") || t.includes("hi") || t.includes("hey")) return "Hello! I can help with information about our services, location, hours and how to request an estimate. What would you like to know?";
  return "I can help with verified information about our services, vehicles we support, location, hours and the estimate process. For technical advice or pricing, please call us at " + BUSINESS.phoneDisplay + " and we'll discuss your requirements directly.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hello — I'm the Johnny's assistant. Ask me about our services, location, hours, or how to request an estimate." }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing, open]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMsgs((m) => [...m, { from: "user", text: clean }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { from: "bot", text: botReply(clean) }]); }, 650);
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="fade-up w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-xl border border-white/10 bg-[#0B1220] shadow-[0_30px_80px_rgba(0,0,0,0.6)]" role="dialog" aria-label="Assistant chat">
          <div className="flex items-center justify-between bg-navy px-5 py-4 border-b border-white/10">
            <div>
              <p className="font-display text-lg font-bold uppercase tracking-wide text-white leading-none">Johnny's Assistant</p>
              <p className="text-[11px] text-mutedtext mt-1">Verified info only · No prices or diagnoses</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-9 w-9 place-items-center border border-white/15 text-white"><X size={17} /></button>
          </div>
          <div className="h-72 overflow-y-auto px-4 py-4 space-y-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${m.from === "user" ? "bg-perfblue text-white" : "bg-white/10 text-slate-100"}`}>{m.text}</p>
              </div>
            ))}
            {typing && <p className="text-xs text-mutedtext">Assistant is typing…</p>}
            <div ref={bottomRef} />
          </div>
          <div className="border-t border-white/10 px-4 py-3">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {QUICK.map((q) => <button key={q} type="button" onClick={() => send(q)} className="text-[11px] font-medium border border-white/15 text-slate-200 px-2.5 py-1.5 hover:border-electric hover:text-white transition-colors">{q}</button>)}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question…" aria-label="Ask a question" className="flex-1 bg-white/10 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-electric" />
              <button type="submit" aria-label="Send message" className="grid h-10 w-10 place-items-center bg-perfblue text-white shrink-0"><Send size={16} /></button>
            </form>
            <div className="mt-3 flex gap-2">
              <Link to="/estimate" onClick={() => setOpen(false)} className="flex-1 text-center text-xs font-bold uppercase tracking-wider bg-perfblue text-white py-2.5">Get an Estimate</Link>
              <a href={BUSINESS.phoneHref} className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider border border-white/20 text-white py-2.5"><Phone size={13} /> Call Now</a>
            </div>
          </div>
        </div>
      )}
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Open assistant chat" className="grid h-13 w-13 sm:h-14 sm:w-14 place-items-center rounded-full bg-perfblue text-white shadow-[0_12px_35px_rgba(40,120,255,0.5)] hover:bg-engblue transition-colors" style={{ height: 52, width: 52 }}>
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
