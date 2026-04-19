"use client";

import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  Services: ["Pitch Deck Creation", "Investor Mock Room", "Funding Strategy", "Due Diligence Prep", "AI Deck Analysis"],
  Company: ["About Zth", "Zth Insider", "Case Studies", "Careers", "Press"],
  Resources: ["Free Pitch Template", "Funding Calculator", "Investor Database", "Cap Table Guide", "SAFE Note Guide"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const socialLinks = [
  { label: "X", href: "#" },
  { label: "in", href: "#" },
  { label: "@", href: "#" },
];

export default function Footer({ onCTAClick }: { onCTAClick: () => void }) {
  return (
    <footer style={{
      background: "#111827",
      paddingTop: "5rem",
      color: "#fff",
    }}>
      <div className="container-xl">
        {/* Top */}
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "4rem" }}>
          {/* Brand column */}
          <div>
            <div style={{
              width: "48px", height: "48px", borderRadius: "50%",
              background: "linear-gradient(135deg, #0077c2, #44a8ee)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", marginBottom: "1rem",
              boxShadow: "0 4px 15px rgba(0,119,194,0.3)",
            }}>
              <span style={{ fontSize: "1.8rem", fontWeight: 900, lineHeight: 1, letterSpacing: "-1.5px", position: "relative", left: "-4px" }}>
                Z<span style={{ fontSize: "0.8rem", position: "absolute", top: "3px", right: "-14px", fontWeight: 800 }}>th</span>
              </span>
            </div>
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: "0.875rem",
              color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "1.5rem",
            }}>
              End-to-end startup fundraising infrastructure. From your first deck to your closing wire.
            </p>
            <div style={{ display: "flex", gap: "0.6rem" }}>
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", transition: "all 0.3s ease", textDecoration: "none",
                  color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem", fontWeight: 700,
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,119,194,0.5)"; e.currentTarget.style.color = "#44a8ee"; e.currentTarget.style.background = "rgba(0,119,194,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <div style={{
                fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "0.85rem",
                color: "#ffffff", marginBottom: "1.25rem",
              }}>
                {title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {links.map((link) => (
                  <button
                    key={link} onClick={onCTAClick}
                    style={{
                      background: "none", border: "none", cursor: "pointer", textAlign: "left",
                      fontFamily: "'Inter', sans-serif", fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.5)", transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.9)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{
          background: "rgba(0,119,194,0.08)", border: "1px solid rgba(0,119,194,0.12)",
          borderRadius: "1.25rem", padding: "2rem 2.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "2rem", flexWrap: "wrap", marginBottom: "3rem",
        }}>
          <div>
            <div style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "1rem",
              color: "#ffffff", marginBottom: "0.3rem",
            }}>
              Zth Insider Newsletter
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
              Fundraising tips, investor intel, and founder playbooks — weekly.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <input
              type="email" placeholder="you@startup.com"
              style={{
                width: "auto", minWidth: 240, padding: "0.875rem 1.25rem",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "0.75rem", color: "#fff",
                fontFamily: "'Inter', sans-serif", fontSize: "0.875rem",
                outline: "none", transition: "border-color 0.2s ease",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(0,119,194,0.4)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
            />
            <button
              onClick={onCTAClick}
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "0.875rem 1.5rem", background: "linear-gradient(135deg, #0077c2, #44a8ee)",
                color: "#fff", border: "none", borderRadius: "0.75rem",
                fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 600,
                cursor: "pointer", transition: "all 0.3s ease",
                boxShadow: "0 4px 15px rgba(0,119,194,0.3)",
              }}
              onMouseOver={(e) => { e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,119,194,0.4)"; }}
              onMouseOut={(e) => { e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,119,194,0.3)"; }}
            >
              Subscribe <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "1.5rem", paddingBottom: "1.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "1rem",
        }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
            © 2025 Zth Inc. All rights reserved.
          </span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
            Built for ambitious founders, by builders who&apos;ve been there.
          </span>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
