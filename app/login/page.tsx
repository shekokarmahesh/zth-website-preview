"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      flexDirection: "column",
      alignItems: "center", 
      justifyContent: "center", 
      backgroundColor: "#ffffff", 
      fontFamily: "'Inter', sans-serif",
      padding: "2rem"
    }}>
      
      {/* Top Centered Logo */}
      <motion.div 
        layout
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: "1.25rem" }}
      >
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{
            width: "56px", height: "56px", borderRadius: "50%", backgroundColor: "#0077c2",
            display: "flex", alignItems: "center", justifyContent: "center", color: "white",
            boxShadow: "0 10px 30px rgba(0,119,194,0.3)"
          }}>
            <span style={{ fontSize: "2rem", fontWeight: 900, lineHeight: 1, letterSpacing: "-1.5px", position: "relative", left: "-4px" }}>
              Z<span style={{ fontSize: "0.9rem", position: "absolute", top: "3px", right: "-16px", fontWeight: 800 }}>th</span>
            </span>
          </div>
        </Link>
      </motion.div>

      {/* Main Centered Dual-Pane Card with Layout Animation */}
      <motion.div 
        layout
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="login-card-container"
        style={{
          display: "flex",
          flexDirection: isLogin ? "row" : "row-reverse",
          width: "100%",
          maxWidth: "850px",
          height: "580px",
          backgroundColor: "#ffffff",
          borderRadius: "1.25rem",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
          border: "2px solid #e0ebf5",
          position: "relative"
        }}
      >
        
        {/* Dynamic Blue Pane (Contains Active Form) */}
        <motion.div 
          layout
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="login-pane-form" 
          style={{
            flex: "1",
            backgroundColor: "#f2f8fc",
            padding: "2.5rem 3.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative"
          }}
        >
          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div 
                key="login-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
              >
                <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#1c1c1c", marginBottom: "1.25rem", textAlign: "center" }}>Login</h1>
                <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <input type="email" placeholder="Email" required style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", outline: "none", fontSize: "0.95rem", fontFamily: "'Inter', sans-serif" }} />
                  <input type="password" placeholder="Password" required style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", outline: "none", fontSize: "0.95rem", fontFamily: "'Inter', sans-serif" }} />
                  <div style={{ textAlign: "center", marginTop: "0.5rem" }}><a href="#" style={{ fontSize: "0.85rem", color: "#4b5563", textDecoration: "none", fontWeight: 500 }}>Forgot password?</a></div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" style={{ width: "100%", padding: "0.6rem", borderRadius: "0.5rem", marginTop: "0.5rem", background: "#1c1c1c", color: "white", fontSize: "1rem", fontWeight: 700, border: "none", cursor: "pointer" }}>Login</motion.button>
                </form>
                
                {/* Divider */}
                <div style={{ display: "flex", alignItems: "center", width: "100%", margin: "1.25rem 0" }}>
                  <div style={{ flex: 1, height: "1px", backgroundColor: "#d1d5db" }} />
                  <span style={{ padding: "0 0.75rem", fontSize: "0.85rem", color: "#6b7280", fontWeight: 600 }}>Or</span>
                  <div style={{ flex: 1, height: "1px", backgroundColor: "#d1d5db" }} />
                </div>
                
                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <motion.button whileHover={{ opacity: 0.9 }} whileTap={{ scale: 0.98 }} style={{ padding: "0.65rem", borderRadius: "0.5rem", border: "none", background: "#1877F2", color: "white", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", cursor: "pointer", width: "100%" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>
                    <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>Login with Facebook</span>
                  </motion.button>
                  <motion.button whileHover={{ backgroundColor: "#ffffff" }} whileTap={{ scale: 0.98 }} style={{ padding: "0.65rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", background: "#ffffff", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", cursor: "pointer", width: "100%" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>Login with Google</span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="signup-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
              >
                <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#1c1c1c", marginBottom: "1.25rem", textAlign: "center" }}>Create Account</h1>
                <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <input type="email" placeholder="Email" required style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", outline: "none", fontSize: "0.95rem", fontFamily: "'Inter', sans-serif" }} />
                  <input type="tel" placeholder="Mobile number" required style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", outline: "none", fontSize: "0.95rem", fontFamily: "'Inter', sans-serif" }} />
                  <input type="password" placeholder="Create password" required style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", outline: "none", fontSize: "0.95rem", fontFamily: "'Inter', sans-serif" }} />
                  <input type="password" placeholder="Confirm password" required style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", outline: "none", fontSize: "0.95rem", fontFamily: "'Inter', sans-serif" }} />
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" style={{ width: "100%", padding: "0.6rem", borderRadius: "0.5rem", marginTop: "1rem", background: "#1c1c1c", color: "white", fontSize: "1rem", fontWeight: 700, border: "none", cursor: "pointer" }}>Sign Up</motion.button>
                </form>
                
                <div style={{ display: "flex", alignItems: "center", width: "100%", margin: "1.25rem 0" }}>
                  <div style={{ flex: 1, height: "1px", backgroundColor: "#d1d5db" }} />
                  <span style={{ padding: "0 0.75rem", fontSize: "0.85rem", color: "#6b7280", fontWeight: 600 }}>Or</span>
                  <div style={{ flex: 1, height: "1px", backgroundColor: "#d1d5db" }} />
                </div>
                
                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <motion.button whileHover={{ opacity: 0.9 }} whileTap={{ scale: 0.98 }} style={{ padding: "0.65rem", borderRadius: "0.5rem", border: "none", background: "#1877F2", color: "white", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", cursor: "pointer", width: "100%" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>
                    <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>Sign up with Facebook</span>
                  </motion.button>
                  <motion.button whileHover={{ backgroundColor: "#ffffff" }} whileTap={{ scale: 0.98 }} style={{ padding: "0.65rem", borderRadius: "0.5rem", border: "1px solid #d1d5db", background: "#ffffff", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", cursor: "pointer", width: "100%" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>Sign up with Google</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic White Pane (Contains Promotional Prompts) */}
        <motion.div 
          layout
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="login-pane-prompt" 
          style={{
            flex: "1",
            backgroundColor: "#ffffff",
            padding: "2.5rem 3.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center"
        }}>
          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div 
                key="login-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
              >
                <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#1c1c1c", marginBottom: "1rem", letterSpacing: "-0.02em" }}>Join the Community</h2>
                <p style={{ color: "#4b5563", fontSize: "1rem", lineHeight: 1.6, marginBottom: "3rem", padding: "0 1rem" }}>Sign up to gain access to our investor network, manage your narrative, and connect with top founders globally.</p>
                <motion.button 
                  onClick={() => setIsLogin(false)}
                  whileHover={{ scale: 1.05, backgroundColor: "#f9fafb" }}
                  whileTap={{ scale: 0.95 }}
                  style={{ padding: "0.65rem 2.5rem", borderRadius: "2rem", border: "2px solid #1c1c1c", background: "transparent", color: "#1c1c1c", fontSize: "1.05rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                >
                  Sign Up
                </motion.button>
              </motion.div>
            ) : (
              <motion.div 
                key="signup-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
              >
                <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#1c1c1c", marginBottom: "1rem", letterSpacing: "-0.02em" }}>Already a Founder?</h2>
                <p style={{ color: "#4b5563", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "2.5rem", padding: "0 0.5rem" }}>Login to access your active pitches, funding stats, and interact with the investor network.</p>
                <motion.button 
                  onClick={() => setIsLogin(true)}
                  whileHover={{ scale: 1.05, backgroundColor: "#f9fafb" }}
                  whileTap={{ scale: 0.95 }}
                  style={{ padding: "0.65rem 2.5rem", borderRadius: "2rem", border: "2px solid #1c1c1c", background: "transparent", color: "#1c1c1c", fontSize: "1.05rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                >
                  Login
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </motion.div>

      <style jsx>{`
        @media (max-width: 768px) {
          /* On mobile: collapse the fixed height, go full-width single pane */
          .login-card-container {
            flex-direction: column !important;
            max-width: 100% !important;
            height: auto !important;
            border-radius: 1.25rem !important;
            border: none !important;
            box-shadow: none !important;
          }
          /* Show only the form pane, hide the promotional side pane */
          .login-pane-prompt {
            display: none !important;
          }
          .login-pane-form {
            flex: unset !important;
            width: 100% !important;
            padding: 2rem 1.5rem !important;
            border-radius: 1.25rem !important;
            border: 2px solid #e0ebf5 !important;
            box-shadow: 0 8px 30px rgba(0,0,0,0.06) !important;
          }
        }
      `}</style>

      {/* Mobile-only Tab Switcher — hidden on desktop */}
      <div className="mobile-tab-switcher" style={{ display: "none" }}>
        <button
          onClick={() => setIsLogin(true)}
          style={{
            flex: 1,
            padding: "0.75rem",
            background: isLogin ? "#0077c2" : "transparent",
            color: isLogin ? "#fff" : "#6b7280",
            border: "none",
            borderRadius: "0.75rem 0 0 0.75rem",
            fontSize: "1rem",
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontFamily: "'Inter', sans-serif"
          }}
        >Login</button>
        <button
          onClick={() => setIsLogin(false)}
          style={{
            flex: 1,
            padding: "0.75rem",
            background: !isLogin ? "#0077c2" : "transparent",
            color: !isLogin ? "#fff" : "#6b7280",
            border: "none",
            borderRadius: "0 0.75rem 0.75rem 0",
            fontSize: "1rem",
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontFamily: "'Inter', sans-serif"
          }}
        >Sign Up</button>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-tab-switcher {
            display: flex !important;
            width: 100%;
            max-width: 340px;
            background: #f0f4f8;
            border-radius: 0.85rem;
            padding: 0.3rem;
            margin-bottom: 1.25rem;
          }
        }
      `}</style>
    </div>
  );
}
