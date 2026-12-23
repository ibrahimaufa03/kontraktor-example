import type { Metadata } from "next";
import Image from "next/image";
import { positions } from "@/data/careers";
export const metadata: Metadata = { title: "Careers", description: "Work with AKSARA on buildings that are considered, precise and built to last." };
export default function Careers() {
  return (
    <div className="wrap pt-12 pb-24">
      <p className="label !text-azure">Careers</p>
      <h1 className="mt-6 text-[clamp(3.5rem,9vw,8rem)] h-bold">Build <span className="h-italic">with us.</span></h1>
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="frame aspect-[4/3] lg:col-span-6"><Image src="/images/stairs.jpg" alt="Wide concrete stairs in a white hall" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" /></div>
        <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
          <h2 className="label !text-ink">Culture</h2>
          <p>We work in small, mixed teams where architects and engineers sit together. Good ideas are tested in the room, not passed along a chain.</p>
          <h2 className="label !text-ink pt-4">Working environment</h2>
          <p>Our Jakarta studio is a daylit workspace with model tables, a materials library and room for site visits and reviews.</p>
        </div>
      </div>
      <section className="rule mt-24 pt-12">
        <h2 className="label">Open positions</h2>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {positions.map((p) => (
            <li key={p.title} className="flex flex-wrap items-center justify-between gap-4 py-6">
              <div><p className="text-2xl font-bold tracking-tight">{p.title}</p><p className="mt-1 text-muted">{p.location} · {p.type}</p></div>
              <a href={`mailto:careers@aksara.example?subject=${encodeURIComponent(p.title)}`} className="btn-line">Apply by email</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
