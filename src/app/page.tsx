"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileText,
  Image as ImageIcon,
  File,
  Plus,
  Menu,
  Printer,
  CreditCard,
  HelpCircle,
  X,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";

export default function UploadPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-background min-h-screen pb-32 font-be-vietnam selection:bg-primary-fixed selection:text-on-primary-fixed">
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 z-[60] h-full w-[280px] bg-surface shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center">
                <h1 className="text-xl font-black text-primary tracking-tight">
                  STEC Printing
                </h1>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 hover:bg-surface-container-high rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-on-surface-variant" />
                </button>
              </div>

              <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                <NavItem
                  icon={<Upload className="w-5 h-5" />}
                  label="Upload Files"
                  active
                  href="/"
                />
                <NavItem
                  icon={<FileText className="w-5 h-5" />}
                  label="Preview Job"
                  href="/preview"
                />
                <NavItem
                  icon={<CreditCard className="w-5 h-5" />}
                  label="Payment"
                  href="/payment"
                />
                <NavItem
                  icon={<Printer className="w-5 h-5" />}
                  label="Printer Status"
                  href="/status"
                />
                <NavItem
                  icon={<HelpCircle className="w-5 h-5" />}
                  label="Help Support"
                  href="/help"
                />
              </nav>

              <div className="p-4 mt-auto border-t border-outline-variant/20">
                <Link href="/login" className="group block">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-between gap-4 px-4 py-4 rounded-2xl bg-inverse-surface text-inverse-on-surface font-bold transition-all shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <ShieldAlert className="w-5 h-5 text-tertiary-fixed-dim" />
                      <span className="tracking-tight">Admin Login</span>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
                  </motion.div>
                </Link>
                <p className="text-[10px] text-center text-on-surface-variant mt-4 opacity-50 font-medium uppercase tracking-widest">
                  Authorized Personnel Only
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-40 w-full border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-6 h-16 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="p-2 hover:bg-surface-container-high rounded-full transition-all active:scale-90"
            >
              <Menu className="w-6 h-6 text-on-surface-variant" />
            </button>
            <h1 className="text-xl font-black text-primary tracking-tight">
              STEC Printing
            </h1>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-surface-container-highest shadow-sm overflow-hidden bg-primary-fixed flex items-center justify-center">
            <span className="text-primary font-bold text-xs">UK</span>
          </div>
        </div>
      </header>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-6 pt-8 max-w-md mx-auto"
      >
        <motion.div
          variants={itemVariants}
          className="w-full bg-secondary-container text-on-secondary-container px-4 py-3 rounded-2xl mb-8 flex items-center justify-between shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="bg-on-secondary-fixed-variant/10 p-1.5 rounded-full">
              <Printer className="w-4 h-4 animate-pulse" />
            </div>
            <span className="text-sm font-bold tracking-tight">
              Printer Ready
            </span>
          </div>
          <span className="text-[9px] uppercase font-black tracking-widest bg-on-secondary-container/10 px-2 py-1 rounded-md">
            A4 - Letter
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-10">
          <h2 className="text-4xl font-black text-on-surface tracking-tighter leading-none mb-3">
            Upload Files
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed font-medium">
            Securely select the documents you wish to print.
          </p>
        </motion.div>

        <motion.section variants={itemVariants} className="mb-10">
          <div className="bg-surface-container-lowest rounded-[2.5rem] p-1.5 border-2 border-dashed border-outline-variant/30 shadow-inner">
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="bg-surface-container-low rounded-[2.3rem] py-16 flex flex-col items-center justify-center text-center px-6 transition-colors hover:bg-surface-container"
            >
              <motion.div
                initial={{ rotate: -10 }}
                animate={{ rotate: 0 }}
                className="w-24 h-24 bg-primary-fixed flex items-center justify-center rounded-[2rem] mb-6 shadow-2xl shadow-primary/20"
              >
                <Upload className="w-10 h-10 text-primary" />
              </motion.div>

              <h3 className="text-2xl font-black mb-2 tracking-tight">
                Drop files here
              </h3>
              <p className="text-sm text-on-surface-variant mb-10 max-w-[220px] font-medium leading-relaxed opacity-70">
                Tap to browse or drag documents into this area
              </p>

              <div className="flex gap-6 mb-10">
                <FileIcon
                  label="PDF"
                  icon={<FileText className="text-error" />}
                />
                <FileIcon
                  label="DOCX"
                  icon={<File className="text-primary" />}
                />
                <FileIcon
                  label="JPG"
                  icon={<ImageIcon className="text-tertiary" />}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-on-primary px-10 py-5 rounded-full font-black shadow-xl shadow-primary/20 flex items-center gap-3"
              >
                <Plus className="w-5 h-5" />
                Select File
              </motion.button>
            </motion.div>
          </div>
        </motion.section>
      </motion.main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-4 bg-surface/90 backdrop-blur-xl border-t border-outline-variant/10 shadow-lg md:hidden rounded-t-[2.5rem]">
        <BottomNavItem
          icon={<Upload className="w-5 h-5" />}
          label="Upload"
          active
        />
        <BottomNavItem
          icon={<FileText className="w-5 h-5" />}
          label="Preview"
        />
        <BottomNavItem icon={<CreditCard className="w-5 h-5" />} label="Pay" />
        <BottomNavItem icon={<Printer className="w-5 h-5" />} label="Status" />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active = false, href = "#" }: any) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ x: 5 }}
        className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${
          active
            ? "bg-primary/10 text-primary font-black"
            : "text-on-surface-variant hover:bg-surface-container-low font-bold"
        }`}
      >
        {icon}
        <span className="tracking-tight">{label}</span>
      </motion.div>
    </Link>
  );
}

function BottomNavItem({ icon, label, active = false }: any) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-2 px-5 rounded-2xl transition-all ${
        active ? "bg-primary text-on-primary" : "text-on-surface-variant/40"
      }`}
    >
      {icon}
      <span className="text-[10px] font-black mt-1 uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

function FileIcon({ icon, label }: any) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="p-3 bg-surface rounded-2xl shadow-sm border border-outline-variant/5">
        {icon}
      </div>
      <span className="text-[10px] font-black tracking-widest opacity-60 uppercase">
        {label}
      </span>
    </div>
  );
}
