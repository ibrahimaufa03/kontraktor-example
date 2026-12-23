import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
export const metadata: Metadata = { title: "Expertise", description: "Architecture, structural engineering, masterplanning, interior design, design management and advisory." };
const images = ["/images/corridor.jpg", "/images/stairs.jpg", "/images/arches.jpg", "/images/corridor.jpg", "/images/stairs.jpg", "/images/arches.jpg"];
export default function Expertise() {
  return (
    <div className="wrap pt-12 pb-24">
      <p className="label !text-azure">Expertise</p>
      <h1 className="mt-6 text-[clamp(3.5rem,9vw,8rem)] h-bold">What we <span className="h-italic">do.</span></h1>
      <div className="mt-20 space-y-24">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className="rule grid scroll-mt-28 gap-10 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="label">{s.num}</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">{s.title}</h2>
              <p className="mt-3 text-azure font-medium">{s.tag}</p>
              <p className="mt-6 text-lg leading-relaxed text-muted">{s.text}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">{s.points.map((x) => <li key={x} className="rule pt-3">{x}</li>)}</ul>
              <Link href="/contact" className="btn-line mt-10">Discuss this service</Link>
            </div>
            <div className={`frame aspect-[4/3] lg:col-span-5 ${i % 2 ? "lg:col-start-8" : "lg:col-start-8 lg:row-start-1"}`}>
              <Image src={images[i]} alt={`${s.title} illustrative photograph`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
