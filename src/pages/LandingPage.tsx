import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import Contact from "../components/Contact";
import ScrollProgress from "../components/ScrollProgress";
import BackToTop from "../components/BackToTop";

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <BackToTop />
    </div>
  );
};

export default LandingPage;
