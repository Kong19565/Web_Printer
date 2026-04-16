"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Printer,
  User,
  Lock,
  Eye,
  EyeOff,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // จำลองการล็อกอิน: บันทึกสถานะ Admin ลง Local Storage
    localStorage.setItem("isAdmin", "true");
    router.push("/");
  };

  return (
    <main className="bg-background min-h-screen flex flex-col relative overflow-hidden font-be-vietnam">
      <div className="w-full h-1 bg-secondary-container"></div>
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 rounded-full bg-primary-fixed opacity-10 blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 rounded-full bg-secondary-fixed opacity-10 blur-3xl"></div>

      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="absolute top-8 left-6 md:left-12 flex items-center gap-2 px-5 py-3 bg-surface/80 backdrop-blur-md border border-outline-variant/30 rounded-2xl text-on-surface hover:bg-surface-container-high transition-all active:scale-95 z-20 shadow-sm"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-bold tracking-tight">Back</span>
      </motion.button>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center justify-center p-4 mb-6 bg-surface-container-highest rounded-2xl shadow-inner"
            >
              <Printer className="w-10 h-10 text-primary" />
            </motion.div>
            <h1 className="text-on-surface text-3xl font-black tracking-tighter mb-2">
              ADMIN PORTAL
            </h1>
            <p className="text-on-surface-variant text-sm font-medium opacity-70">
              STEC Printing Administration
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-outline-variant/10">
            <h2 className="text-on-surface text-xl font-bold mb-8 text-center tracking-tight">
              Admin Login
            </h2>

            <form className="space-y-6" onSubmit={handleLogin}>
              <div className="space-y-2">
                <label className="text-on-surface-variant text-xs font-bold uppercase tracking-widest ml-1 opacity-60">
                  Email or Username
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all"
                    placeholder="admin@stec.com"
                    type="text"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-on-surface-variant text-xs font-bold uppercase tracking-widest ml-1 opacity-60">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-12 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="bg-error-container/30 p-3 rounded-xl flex gap-3 items-start border border-error/10">
                <ShieldAlert className="w-5 h-5 text-error shrink-0" />
                <p className="text-[10px] text-on-surface-variant font-medium leading-tight">
                  Security Notice: All login attempts are monitored and logged.
                  Unauthorized access is strictly prohibited.
                </p>
              </div>

              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 10px 25px -5px rgba(0, 86, 210, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-primary text-on-primary py-5 rounded-full font-black shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all mt-4"
              >
                Login
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
