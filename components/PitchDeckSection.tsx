"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";

const accordionData = [
  { title: "500+ Decks Delivered", content: "We've completed over 500 successful pitch decks across various industries and growth stages, optimizing narratives for maximum visual and logical impact." },
  { title: "98% Success Rate", content: "Our custom frameworks consistently help founders secure follow-on meetings and term sheets from top-tier institutional investors." },
  { title: "$2B+ Capital Raised", content: "Collectively, our clients have raised over two billion dollars using our proprietary storytelling flow and financial modeling." },
];

interface Props {
  onCTAClick: () => void;
}

export default function PitchDeckSection({ onCTAClick }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -5]);
  const scale = useTransform(scrollYProgress, [0, 0.4, 1], [0.9, 1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.5]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]); 

  return (
    <section id="pitch-deck" ref={containerRef} className="section-pad" style={{ background: "#ffffff", padding: "clamp(5rem, 10vw, 8rem) 0", overflow: "hidden" }}>
      <div className="container-xl" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
        <div className="pitch-grid" style={{ alignItems: "center" }}>
          
          {/* Left - 3D Animated Card */}
          <div style={{ perspective: 1200, perspectiveOrigin: "50% 50%" }}>
            <motion.div style={{ rotateX, scale, opacity, y, transformOrigin: "center top", transformStyle: "preserve-3d" }}>
              <div style={{
                padding: "3px",
                background: "linear-gradient(145deg, rgba(0,119,194,0.08), rgba(0,119,194,0.02))",
                border: "1px solid rgba(0,119,194,0.1)",
                borderRadius: "1.5rem",
                boxShadow: "0 30px 80px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)",
              }}>
                <div 
                  className="mobile-image-frame"
                  style={{
                    width: "100%", aspectRatio: "4/5",
                    background: "#f1f5f9", borderRadius: "1.35rem",
                    overflow: "hidden", position: "relative",
                  }}
                >
                  <motion.div style={{
                    width: "100%", height: "100%", scale: imgScale,
                    backgroundImage: "url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop')",
                    backgroundSize: "cover", backgroundPosition: "center",
                  }} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
              fontWeight: 800, color: "#111827", lineHeight: 1.2,
              marginBottom: "1.5rem", letterSpacing: "-0.03em",
            }}>
              Custom Pitch Deck<br />(Manual)
            </h2>
            
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: "1.05rem",
              color: "#6b7280", lineHeight: 1.65, marginBottom: "3rem", maxWidth: "90%",
            }}>
              Expert-designed decks crafted with deep narrative logic, market research, storytelling, design standards, and investor psychology.
            </p>

            {/* Accordion */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: "3rem", borderTop: "1px solid #e5e7eb" }}>
              {accordionData.map((item, index) => (
                <div key={index} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    style={{
                      width: "100%", padding: "1.5rem 0",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      background: "none", border: "none", cursor: "pointer",
                      fontFamily: "'Inter', sans-serif", fontSize: "1.05rem",
                      fontWeight: 600, color: "#111827", textAlign: "left", outline: "none",
                    }}
                  >
                    {item.title}
                    <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown size={20} color="#9ca3af" />
                    </motion.div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openIndex === index ? "auto" : 0, opacity: openIndex === index ? 1 : 0 }}
                    style={{ overflow: "hidden" }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <p style={{ paddingBottom: "1.5rem", color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.65, fontFamily: "'Inter', sans-serif" }}>
                      {item.content}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>

            <motion.button
              onClick={onCTAClick}
              whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(0,119,194,0.25)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "#0077c2", color: "white",
                padding: "1rem 2.5rem", borderRadius: "9999px",
                border: "none", fontSize: "1rem", fontWeight: 600,
                cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem",
                fontFamily: "'Inter', sans-serif",
                boxShadow: "0 4px 20px rgba(0,119,194,0.2)",
                transition: "all 0.3s ease",
              }}
            >
              Book now <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .pitch-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
        }
        @media (max-width: 768px) {
          .pitch-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .mobile-image-frame {
            aspect-ratio: 16/9 !important;
          }
        }
      `}</style>
    </section>
  );
}
