"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems } from "@/data/nav";

const underline = "relative after:absolute after:inset-x-0 after:-bottom-1 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-azure after:transition-transform hover:after:scale-x-100";
export const Logo = () => (
  <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-[0.12em]"><span className="size-3.5 bg-azure" aria-hidden />AKSARA</Link>
);
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-40 border-b border-line">
      <div className="wrap flex h-24 items-center justify-between md:grid md:grid-cols-3">
        <Logo />
        <nav aria-label="Main" className="hidden md:flex justify-center gap-10 font-medium">
          {navItems.map((n) => <Link key={n.href} href={n.href} className={underline}>{n.label}</Link>)}
        </nav>
        <div className="hidden md:flex justify-end">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold hover:border-ink">Start a project <ArrowUpRight size={15} /></Link>
        </div>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} className="md:hidden grid size-12 place-items-center rounded-full border border-line bg-white">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden bg-ivory">
            <div className="wrap flex flex-col py-4 text-2xl font-semibold">
              {navItems.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line py-4">{n.label}</Link>)}
              <Link href="/contact" onClick={() => setOpen(false)} className="btn mt-6 self-start">Start a project</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
