"use client";

import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar, Footer, PreLoader, Background } from "@/components/common";
import {
  Hero,
  About,
  Skills,
  Education,
  Experience,
  Projects,
  Contact,
} from "@/components/sections";

export function PortfolioPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <PreLoader />;

  return (
    // reducedMotion="user" makes every Framer Motion animation on the site
    // respect the same OS setting; CSS animations are handled in globals.css.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        <Background />


        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </MotionConfig>
  );
}
