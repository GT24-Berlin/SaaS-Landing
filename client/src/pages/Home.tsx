/**
 * Gutachtery24 — One-Page-Scroll-Funnel (Attention → Interest → Desire → Trust → Action).
 * Design: "Lumen Depth" Liquid Glass auf tiefem Navy. Siehe ideas.md.
 */
import { useReveal } from "@/hooks/useReveal";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import USP from "@/components/USP";
import Savings from "@/components/Savings";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";

export default function Home() {
  useReveal();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Animated aurora background */}
      <div className="aurora-bg" aria-hidden>
        <div className="aurora-blob teal" />
        <div className="aurora-blob amber" />
        <div className="aurora-blob teal2" />
      </div>

      <Navbar />

      <main>
        <Hero />
        <Problem />
        <Solution />
        <USP />
        <Savings />
        <SocialProof />
        <Features />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <CookieBanner />
    </div>
  );
}
