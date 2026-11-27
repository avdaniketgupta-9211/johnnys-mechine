import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import TwoWheeler from "./pages/TwoWheeler";
import FourWheeler from "./pages/FourWheeler";
import EngineMachining from "./pages/EngineMachining";
import EngineReconditioning from "./pages/EngineReconditioning";
import ComponentRepair from "./pages/ComponentRepair";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Estimate from "./pages/Estimate";
import { BUSINESS } from "./data/site";

const META: Record<string, { title: string; desc: string }> = {
  "/": { title: "Johnny's Machine Shop Ltd. | Automotive Machining in Prince Rupert, BC", desc: "Specialized automotive machining and mechanical solutions for motorcycles, scooters, cars and SUVs in Prince Rupert, BC. Precision built. Performance driven." },
  "/about": { title: "About Us | Johnny's Machine Shop Ltd., Prince Rupert, BC", desc: "Learn about Johnny's Machine Shop Ltd. — automotive machining and mechanical solutions for two- and four-wheelers in Prince Rupert, BC." },
  "/services": { title: "All Services | Johnny's Machine Shop Ltd., Prince Rupert, BC", desc: "Automotive machining, engine reconditioning and precision component repair for motorcycles, scooters, cars and SUVs in Prince Rupert, BC." },
  "/services/two-wheeler": { title: "Two-Wheeler Services | Johnny's Machine Shop Ltd.", desc: "Machining and mechanical solutions for motorcycles and scooters in Prince Rupert, BC." },
  "/services/four-wheeler": { title: "Four-Wheeler Services | Johnny's Machine Shop Ltd.", desc: "Machining and mechanical solutions for passenger cars and SUVs in Prince Rupert, BC." },
  "/services/engine-machining": { title: "Engine Machining | Johnny's Machine Shop Ltd.", desc: "Precision engine machining — pistons, crankshafts, blocks and cylinder heads — in Prince Rupert, BC." },
  "/services/engine-reconditioning": { title: "Engine Reconditioning | Johnny's Machine Shop Ltd.", desc: "Engine reconditioning for motorcycles, scooters, cars and SUVs in Prince Rupert, BC." },
  "/services/component-repair": { title: "Component Repair | Johnny's Machine Shop Ltd.", desc: "Precision component repair and cylinder head services in Prince Rupert, BC." },
  "/gallery": { title: "Gallery | Johnny's Machine Shop Ltd., Prince Rupert, BC", desc: "Automotive gallery — motorcycle and car engine work, precision components and workshop craft." },
  "/contact": { title: "Contact Us | Johnny's Machine Shop Ltd., Prince Rupert, BC", desc: `Contact Johnny's Machine Shop Ltd. at ${BUSINESS.address}. Call ${BUSINESS.phoneDisplay} or email ${BUSINESS.email}. ${BUSINESS.hours}.` },
  "/estimate": { title: "Request an Estimate | Johnny's Machine Shop Ltd.", desc: "Request an estimate for automotive machining or mechanical services in Prince Rupert, BC." },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);
  useEffect(() => {
    const m = META[pathname] || META["/"];
    document.title = m.title;
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) { tag = document.createElement("meta"); tag.name = "description"; document.head.appendChild(tag); }
    tag.content = m.desc;
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div id="top" className="min-h-screen bg-carbon text-arctic">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-perfblue focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold">Skip to content</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/two-wheeler" element={<TwoWheeler />} />
          <Route path="/services/four-wheeler" element={<FourWheeler />} />
          <Route path="/services/engine-machining" element={<EngineMachining />} />
          <Route path="/services/engine-reconditioning" element={<EngineReconditioning />} />
          <Route path="/services/component-repair" element={<ComponentRepair />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/estimate" element={<Estimate />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
}
