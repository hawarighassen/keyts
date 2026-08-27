import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

// Pages
import RoboticsPlatform from "./pages/RoboticsPlatform";
import Workshops from "./pages/Workshops";
import ThreeDPrinting from "./pages/ThreeDPrinting";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";

// Home Components
import Hero from "./components/Hero";
import { AboutSection, LeadersSection, WhoWeAreSection, WhyChooseSection } from "./components/AboutAndWhy";

function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <LeadersSection />
      <WhoWeAreSection />
      <WhyChooseSection />
    </>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main style={{ minHeight: "calc(100vh - 200px)" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/robotics-platform" element={<RoboticsPlatform />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/3d-printing" element={<ThreeDPrinting />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
