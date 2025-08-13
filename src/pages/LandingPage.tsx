import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import PortfolioPreview from "../components/PortfolioPreview";
import About from "../components/About";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";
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
        <PortfolioPreview />
        <About />
        <CallToAction />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default LandingPage;
