"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Apple } from "lucide-react";

export default function AccountLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle mouse move parallax effect on background
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) * 0.012;
      const y = (e.clientY - window.innerHeight / 2) * 0.012;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      // Simulate login and redirect to dashboard
      router.push("/dashboard");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-background font-sans text-primary">
      {/* Background Image Layer with Parallax */}
      <motion.div
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
        className="absolute inset-0 z-0 scale-105 filter blur-[6px] brightness-90"
      >
        <div className="absolute inset-0 bg-black/15 z-10" />
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUrbv-xa3soa-MftBpUc3O3bcVK1SRIYTWWKnKL7_mjgVjCrr7nc0fERkqqThj9WnCxbYsMLpnwALaIhE-R_gWJ8Aobw-5v139TsGu7hBn8-ZmT_68ixPH6Lv2gkrOj2_PMJCwF_xolBOZmUGVRtPxbM86ln38--gSo7QnpZd2_EnDKAytxH5ZdPyhSQMzok6_I1TAQtIwAQZQ-uyPZZLb2qMa8t_mBdXxpS_IcRtGqgrjW12MtcWJcp2pHwhbQUZSXGkgCzI-8qI"
          alt="Nordic Interior Background"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Spacing for Top Bar Suppressed (Transactional Page) */}
      <div className="h-10 relative z-10" />

      {/* Main Login Card */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel w-full max-w-[480px] p-10 md:p-14 shadow-2xl rounded-sm border border-outline-variant/30 text-center"
        >
          {/* Brand Logo */}
          <div className="mb-12">
            <Link
              href="/"
              className="flex items-center justify-center gap-3 font-serif text-3xl md:text-4xl text-primary tracking-tighter mb-2"
            >
              <Image
                src="/logo/Logo.jpeg"
                alt="CarpetByYRC Logo"
                width={44}
                height={44}
                style={{ height: "auto" }}
                className="object-contain rounded-sm"
              />
              <span>CarpetByYRC</span>
            </Link>
            <h1 className="font-serif text-lg text-on-surface-variant italic opacity-80">
              Welcome Back
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSignIn} className="space-y-8 text-left">
            {/* Email */}
            <div className="relative border-b border-outline-variant/60 py-1.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 p-0 font-sans text-sm tracking-wider uppercase text-primary placeholder:text-on-surface-variant/40"
              />
            </div>

            {/* Password */}
            <div className="relative border-b border-outline-variant/60 py-1.5">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="PASSWORD"
                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 p-0 font-sans text-sm tracking-wider uppercase text-primary placeholder:text-on-surface-variant/40"
              />
            </div>

            <div className="flex justify-between items-center text-[10px] tracking-widest uppercase font-semibold text-on-surface-variant/80">
              <label className="flex items-center space-x-2.5 cursor-pointer hover:text-primary transition-colors">
                <input
                  type="checkbox"
                  className="w-3.5 h-3.5 rounded-none border-outline-variant/60 text-primary focus:ring-0 cursor-pointer bg-transparent"
                />
                <span>Remember me</span>
              </label>
              <Link href="#" className="hover:text-primary transition-colors">
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-primary text-on-primary py-5 font-sans text-[10px] font-bold uppercase tracking-[0.25em] hover:opacity-90 transition-all duration-300 shadow-md active:scale-[0.99] flex items-center justify-center gap-2"
            >
              Sign In
            </button>
          </form>

          {/* Or Continue With */}
          <div className="relative my-10 flex items-center justify-center">
            <div className="w-full h-px bg-outline-variant/30"></div>
            <span className="absolute px-4 bg-surface-container-low font-sans text-[9px] font-semibold tracking-widest text-on-surface-variant/60 uppercase">
              Or continue with
            </span>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center space-x-2 py-4 border border-outline-variant/60 hover:bg-surface-container-low/50 transition-all text-xs font-semibold tracking-widest uppercase text-on-surface-variant hover:text-primary">
              <Apple className="w-4 h-4" />
              <span>Apple</span>
            </button>
            <button className="flex items-center justify-center space-x-2 py-4 border border-outline-variant/60 hover:bg-surface-container-low/50 transition-all text-xs font-semibold tracking-widest uppercase text-on-surface-variant hover:text-primary">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 12.24 6.033 12.24 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.984 0-.739-.08-1.3-.177-1.859l-10.616-.312z" />
              </svg>
              <span>Google</span>
            </button>
          </div>

          {/* Register Link */}
          <div className="mt-12">
            <p className="font-sans text-xs text-on-surface-variant mb-2">
              New to CarpetByYRC?
            </p>
            <Link
              href="#"
              className="font-sans text-[10px] font-bold tracking-widest uppercase border-b border-primary pb-1 hover:opacity-75 transition-opacity text-primary"
            >
              Create Account
            </Link>
          </div>
        </motion.div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 px-6 md:px-16 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-semibold tracking-widest uppercase text-on-surface-variant/60 border-t border-outline-variant/10 bg-surface/40 backdrop-blur-sm">
        <p>© 2024 CarpetByYRC. CRAFTED FOR PERMANENCE.</p>
        <div className="flex space-x-8">
          <Link href="#" className="hover:text-primary transition-colors">Shipping</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
          <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}
