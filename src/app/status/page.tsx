"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  FileText,
  Printer,
  Clock,
  PlusCircle,
  LogOut,
  HelpCircle,
  ArrowRight,
  Info,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

export default function StatusPage() {
  const [progress, setProgress] = useState(40);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 0.5 : 100));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background min-h-screen pb-24 font-be-vietnam">
      {/* Top Banner */}
      <div className="w-full bg-secondary-container py-2 flex justify-center items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
        <span className="text-[10px] font-black text-on-secondary-container uppercase tracking-[0.2em]">
          Printer active: Station 04
        </span>
      </div>

      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-40 w-full border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-6 h-16 max-w-7xl mx-auto">
          <h1 className="text-xl font-black text-primary tracking-tight">
            Printing Status
          </h1>
          <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
            <Printer className="w-5 h-5 text-primary" />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-10 space-y-8">
        {/* Success Message */}
        <motion.section
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center flex flex-col items-center gap-4"
        >
          <div className="w-28 h-28 rounded-[2.5rem] bg-secondary flex items-center justify-center shadow-2xl shadow-secondary/20">
            <CheckCircle2 className="w-14 h-14 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-on-surface tracking-tighter">
              Payment Successful
            </h2>
            <p className="text-on-surface-variant text-sm font-bold opacity-60">
              Order #PX-77291 • $4.80
            </p>
          </div>
        </motion.section>

        {/* Real-time Progress Card */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-container-lowest p-8 rounded-[2.5rem] border border-secondary/10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-secondary/5 blur-3xl rounded-full"></div>

          <div className="relative z-10 flex flex-col gap-8">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <span className="bg-primary text-on-primary text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Queue #1
                </span>
                <h3 className="text-4xl font-black text-on-surface tracking-tighter mt-3">
                  {Math.floor((progress / 100) * 5)}{" "}
                  <span className="text-on-surface-variant text-lg font-bold opacity-40">
                    / 5 pages
                  </span>
                </h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">
                  Remaining
                </p>
                <p className="text-xl font-black text-on-surface tracking-tight">
                  ~35s
                </p>
              </div>
            </div>

            {/* Progress Bar Container */}
            <div className="h-5 w-full bg-surface-container-high rounded-full overflow-hidden p-1 shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full relative"
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </motion.div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline-variant/10">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-black truncate text-on-surface uppercase tracking-tight">
                  Marketing_Report_V2.pdf
                </p>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">
                  Standard A4 • Color
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Action Buttons */}
        <section className="space-y-4 pt-4">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary text-on-primary py-5 rounded-full font-black flex items-center justify-between px-8 shadow-xl shadow-primary/20 group"
            >
              <div className="flex items-center gap-3">
                <PlusCircle className="w-5 h-5" />
                <span>Print More Files</span>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>

          <div className="grid grid-cols-2 gap-4">
            <Link href="/">
              <button className="w-full bg-surface-container-high text-on-surface py-4 rounded-full font-bold text-xs flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors">
                <LogOut className="w-4 h-4" />
                Exit Journey
              </button>
            </Link>
            <button className="w-full bg-tertiary-fixed text-on-tertiary-fixed-variant py-4 rounded-full font-bold text-xs flex items-center justify-center gap-2 hover:brightness-95 transition-all">
              <HelpCircle className="w-4 h-4" />
              Call Help
            </button>
          </div>
        </section>

        {/* Privacy Note */}
        <div className="bg-surface-container-low p-6 rounded-3xl border-l-4 border-secondary flex gap-4 items-start">
          <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-on-surface-variant font-medium">
            Your documents are securely deleted from our servers immediately
            after the physical print job completes.
          </p>
        </div>
      </main>
    </div>
  );
}
