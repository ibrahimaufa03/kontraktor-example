import Link from "next/link";
import { navItems } from "@/data/nav";
import { Logo } from "./Navbar";
export function Footer() {
  return (
    <footer className="mt-32 bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1"><Logo /><p className="mt-4 text-sm text-white/60">Architecture and engineering.</p></div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">{navItems.map((n) => <Link key={n.href} href={n.href} className="hover:text-mint">{n.label}</Link>)}</nav>
        <div className="text-sm text-white/70 space-y-2">
          <p><a className="hover:text-mint" href="mailto:hello@aksara.example">hello@aksara.example</a></p>
          <p><a className="hover:text-mint" href="tel:+620000000000">+62 000 0000 0000</a></p>
          <p>Jakarta, Indonesia (address to be confirmed)</p>
        </div>
        <p className="label !text-white/50 md:self-end">© 2026 AKSARA. Sample website, fictional.</p>
      </div>
    </footer>
  );
}
