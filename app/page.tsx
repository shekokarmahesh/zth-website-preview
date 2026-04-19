"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

import Loader from "@/components/Loader";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ValuePropositionSection from "@/components/ValuePropositionSection";
import PitchDeckSection from "@/components/PitchDeckSection";
import MockRoomSection from "@/components/MockRoomSection";
import ServicesSection from "@/components/ServicesSection";
import TractionSection from "@/components/TractionSection";
import FundingSection from "@/components/FundingSection";
import ConsultationSection from "@/components/ConsultationSection";
import InsiderSection from "@/components/InsiderSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();

  const handleLoaderComplete = useCallback(() => setLoaded(true), []);
  const goToBook = useCallback(() => router.push("/book"), [router]);

  return (
    <>
      {/* Loader */}
      {!loaded && <Loader onComplete={handleLoaderComplete} />}

      {/* Main app  */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.6s ease",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Header onBookNow={goToBook} />

        <main>
          <HeroSection onCTAClick={goToBook} />
          <ValuePropositionSection onCTAClick={goToBook} />
          <PitchDeckSection onCTAClick={goToBook} />
          <TractionSection />
          <MockRoomSection onCTAClick={goToBook} />
          <ServicesSection onCTAClick={goToBook} />
          <FundingSection onCTAClick={goToBook} />
          <ConsultationSection onCTAClick={goToBook} />
          <InsiderSection onCTAClick={goToBook} />
          <CTASection onCTAClick={goToBook} />
        </main>

        <Footer onCTAClick={goToBook} />
      </div>
    </>
  );
}
