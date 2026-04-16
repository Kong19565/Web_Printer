"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Settings2, 
  ChevronRight, 
  Palette, 
  Layers, 
  FileStack, 
  CreditCard, 
  Plus,
  Minus,
  Printer,
  ChevronDown,
  UserCog,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { dbService } from "@/services/api";
import { printerService } from "@/services/printer";

export default function PreviewPage() {
  const router = useRouter();
  const [copies, setCopies] = useState(1);
  const [colorMode, setColorMode] = useState("color");
  const [selectedPrinter, setSelectedPrinter] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const adminStatus = localStorage.getItem("isAdmin");
    if (adminStatus === "true") setIsAdmin(true);
  }, []);

  const handleAction = async () => {
    if (!selectedPrinter || isProcessing) return;
    setIsProcessing(true);

    // 1. Save Job to Database (Logic bridge)
    const job = await dbService.createPrintJob({
      printer: selectedPrinter,
      copies,
      mode: colorMode,
      isAdmin
    });

    if (isAdmin) {
      // 2. If Admin, Send to Printer directly
      await printerService.sendToPrinter(job.jobId, selectedPrinter, "FILE_DATA_HERE");
      router.push("/status");
    } else {
      // 3. If User, go to Payment
      router.push("/payment");
    }
    setIsProcessing(false);
  };

  return (
    <div className="bg-background min-h-screen pb-32 font-be-vietnam selection:bg-primary-fixed">
      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-40 w-full border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-6 h-16 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-surface-container-high rounded-full transition-all active:scale-90">
              <ArrowLeft className="w-6 h-6 text-on-surface-variant" />
            </button>
            <h1 className="text-xl font-black text-primary tracking-tight">Review Order</h1>
          </div>
          {isAdmin ? (
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-tertiary-fixed border-2 border-surface shadow-sm text-on-tertiary-fixed">
              <UserCog className="w-5 h-5" />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50 hidden sm:block">Step 2 of 3</span>
              <div className="w-12 h-1 bg-surface-container-high rounded-full overflow-hidden">
                 <div className="w-2/3 h-full bg-primary rounded-full"></div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="px-6 pt-8 max-w-md mx-auto">
        <section className="mb-8">
          <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60 ml-2 mb-2 block">
            Target Printer <span className="text-error">*</span>
          </label>
          <div className="relative">
            <select 
              value={selectedPrinter}
              onChange={(e) => setSelectedPrinter(e.target.value)}
              className="w-full appearance-none bg-surface-container-lowest border-2 border-outline-variant/20 rounded-2xl py-4 pl-12 pr-10 text-on-surface font-bold focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
            >
              <option value="" disabled>Select a printer...</option>
              <option value="STEC-Printer-01">STEC-Printer-01 (Library)</option>
              <option value="STEC-Printer-02">STEC-Printer-02 (Lobby)</option>
            </select>
            <Printer className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant opacity-50 pointer-events-none" />
          </div>
        </section>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-surface-container-lowest rounded-[2.5rem] p-4 shadow-xl mb-10 border border-outline-variant/10"
        >
          <div className="bg-surface-container-low aspect-[1/1.4] rounded-[2rem] overflow-hidden relative group">
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
               <FileStack className="w-32 h-32" />
            </div>
            <div className="p-10 space-y-4 text-center flex flex-col items-center">
              <div className="h-4 bg-on-surface/5 rounded-full w-3/4 mb-4"></div>
              <p className="text-[10px] font-bold text-outline uppercase tracking-widest">Document Preview Area</p>
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center bg-white/60 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Page 1 of 12</span>
              <div className="flex gap-2">
                 <button className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-surface"><Minus className="w-4 h-4" /></button>
                 <button className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-surface"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </motion.div>

        <section className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant">Print Settings</h3>
            </div>
            <span className="text-[10px] font-bold bg-primary-fixed text-on-primary-fixed px-2 py-1 rounded-md uppercase">8 / 12 Selected</span>
          </div>

          <div className="space-y-4">
            <SettingCard icon={<Palette className="w-5 h-5" />} label="Color Mode" value={colorMode === "color" ? "Full Color" : "Grayscale"} onClick={() => setColorMode(colorMode === "color" ? "grayscale" : "color")} />
            <SettingCard icon={<Layers className="w-5 h-5" />} label="Double-sided" value="On (Flip on long edge)" />
            <div className="bg-surface-container-low p-6 rounded-[2rem] flex items-center justify-between border border-outline-variant/10 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-surface flex items-center justify-center rounded-xl shadow-sm text-xs font-black">x{copies}</div>
                <span className="font-bold text-on-surface">Copies</span>
              </div>
              <div className="flex items-center gap-4 bg-surface rounded-full p-1 border border-outline-variant/10 shadow-inner">
                <button onClick={() => setCopies(Math.max(1, copies - 1))} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="font-black text-lg w-6 text-center">{copies}</span>
                <button onClick={() => setCopies(copies + 1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 mb-8">
          <motion.button 
            whileHover={selectedPrinter && !isProcessing ? { scale: 1.02 } : {}}
            whileTap={selectedPrinter && !isProcessing ? { scale: 0.98 } : {}}
            onClick={handleAction}
            disabled={!selectedPrinter || isProcessing}
            className={`w-full py-5 rounded-full font-black flex items-center justify-between px-8 transition-all ${
              selectedPrinter && !isProcessing
                ? (isAdmin ? "bg-primary text-on-primary shadow-xl shadow-primary/20" : "bg-on-surface text-surface shadow-xl") 
                : "bg-surface-container-highest text-outline cursor-not-allowed opacity-50"
            }`}
          >
            <div className="flex items-center gap-3">
               {isAdmin ? <Printer className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
               <span>{isProcessing ? "Processing..." : (isAdmin ? "Free Print" : "Proceed to Pay")}</span>
            </div>
            {!isProcessing && (isAdmin ? <ArrowRight className="w-5 h-5" /> : <span className="text-sm font-black">$4.80</span>)}
          </motion.button>
          
          {!selectedPrinter && (
             <p className="text-center text-error text-[10px] font-bold mt-4 animate-pulse uppercase tracking-widest">
               Please select a target printer first.
             </p>
          )}
        </div>
      </main>
    </div>
  );
}

function SettingCard({ icon, label, value, onClick }: any) {
  return (
    <motion.div whileTap={{ scale: 0.98 }} onClick={onClick} className="bg-surface-container-lowest p-6 rounded-[2rem] flex items-center justify-between shadow-sm border border-outline-variant/10 cursor-pointer hover:bg-surface-container-low transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-primary-fixed flex items-center justify-center rounded-xl text-primary shadow-inner">
          {icon}
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">{label}</span>
          <span className="font-bold text-on-surface">{value}</span>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-outline opacity-40" />
    </motion.div>
  );
}