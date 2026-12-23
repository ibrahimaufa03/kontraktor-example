import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
export function ProjectCard({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <Link href={`/projects/${p.slug}`} className={`group block ${className}`}>
      <div className="frame aspect-[4/3]"><Image src={p.image} alt={p.alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" /></div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div><h3 className="text-2xl font-bold tracking-tight">{p.title}</h3><p className="mt-1 text-muted">{p.location} · {p.category}</p></div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-azure group-hover:text-white"><ArrowUpRight size={18} aria-hidden /></span>
      </div>
    </Link>
  );
}
