"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  QrCode,
  Timer,
  CheckCircle2,
  FileText,
  Palette,
  Layers,
  ChevronLeft,
  UploadCloud,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PaymentPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-background min-h-screen pb-20 font-be-vietnam">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-40 w-full border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-6 h-16 max-w-7xl mx-auto">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-surface-container-high rounded-full transition-all active:scale-90"
          >
            <ArrowLeft className="w-6 h-6 text-on-surface-variant" />
          </button>
          <h1 className="text-xl font-black text-primary tracking-tight">
            Payment
          </h1>
          <div className="w-10"></div>
        </div>
      </header>

      {/* Secure Ribbon */}
      <div className="bg-secondary-container py-2 flex justify-center items-center gap-2">
        <span className="text-on-secondary-container text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse"></span>
          Secure Payment Terminal
        </span>
      </div>

      <main className="max-w-md mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-on-surface tracking-tighter">
            Scan to Pay
          </h2>
          <p className="text-on-surface-variant text-sm font-medium opacity-70">
            Complete payment to start printing
          </p>
        </div>

        {/* QR Code Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest rounded-[2.5rem] p-8 flex flex-col items-center shadow-2xl border border-secondary/10 mb-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <QrCode className="w-32 h-32" />
          </div>

          <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 mb-8 shadow-inner">
            <div className="w-48 h-48 bg-slate-100 flex items-center justify-center rounded-2xl">
              <QrCode className="w-32 h-32 text-slate-300" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-primary">
              <Timer className="w-5 h-5" />
              <span className="text-2xl font-black tabular-nums">
                {formatTime(timeLeft)}
              </span>
            </div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-50">
              Valid for five minutes
            </p>
          </div>

          {/* Upload Slip Mockup */}
          <div className="w-full mt-8 pt-8 border-t border-outline-variant/20">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex flex-col items-center gap-3 p-6 rounded-3xl bg-secondary/5 border-2 border-dashed border-secondary/20 hover:bg-secondary/10 transition-colors"
            >
              <UploadCloud className="w-8 h-8 text-secondary" />
              <span className="text-sm font-black text-secondary uppercase tracking-widest">
                Upload Payment Slip
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Receipt Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-surface-container-low rounded-[2rem] p-8 relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">
                Order #AP-90421
              </span>
              <h3 className="text-xl font-black text-on-surface tracking-tight">
                Receipt Summary
              </h3>
            </div>
            <CheckCircle2 className="w-8 h-8 text-primary opacity-20" />
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter opacity-50">
                File Name
              </span>
              <span className="font-bold text-on-surface truncate">
                Annual_Report_2024.pdf
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter opacity-50">
                  Selected Pages
                </span>
                <span className="font-bold text-on-surface">8/12 Pages</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter opacity-50">
                  Format
                </span>
                <span className="font-bold text-on-surface">A4 Standard</span>
              </div>
            </div>
          </div>

          <div className="bg-primary-fixed p-5 rounded-2xl flex justify-between items-center shadow-sm">
            <span className="font-black text-on-primary-fixed text-sm uppercase tracking-widest">
              Total Amount
            </span>
            <span className="text-2xl font-black text-on-primary-fixed">
              $4.80 USD
            </span>
          </div>
        </motion.div>

        <Link href="/status">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-10 py-5 bg-on-surface text-surface rounded-full font-black uppercase tracking-widest shadow-xl transition-all"
          >
            I have already paid
          </motion.button>
        </Link>
      </main>
    </div>
  );
}
