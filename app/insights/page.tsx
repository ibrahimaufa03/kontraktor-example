import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/data/insights";
export const metadata: Metadata = { title: "Insights", description: "Architectural and engineering perspectives from AKSARA." };
export default function Insights() {
  return (
    <div className="wrap pt-12 pb-24">
      <p className="label !text-azure">Insights</p>
      <h1 className="mt-6 text-[clamp(3.5rem,9vw,8rem)] h-bold">Notes from <span className="h-italic">the studio.</span></h1>
      <ul className="mt-16 divide-y divide-line border-y border-line">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/insights/${a.slug}`} className="group grid items-center gap-6 py-8 md:grid-cols-[1fr_2fr_180px]">
              <div className="frame aspect-[4/3] md:w-56"><Image src={a.image} alt={a.alt} fill sizes="224px" className="object-cover" /></div>
              <div><p className="label">{a.category} · {a.date}</p><h2 className="mt-2 text-3xl font-bold tracking-tight group-hover:text-azure">{a.title}</h2><p className="mt-2 text-muted">{a.summary}</p></div>
              <span className="label justify-self-start md:justify-self-end">Read →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
