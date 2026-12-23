import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projects.find((x) => x.slug === (await params).slug);
  return { title: p?.title ?? "Project", description: p?.summary };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="wrap pt-12 pb-24">
      <Link href="/projects" className="label hover:text-ink">← All projects</Link>
      <h1 className="mt-6 text-[clamp(3.5rem,9vw,8rem)] h-bold">{p.title}</h1>
      <p className="mt-6 label">{p.location} · {p.category} · {p.year}</p>
      <div className="frame mt-12 aspect-[16/10]"><Image src={p.image} alt={p.alt} fill priority sizes="100vw" className="object-cover" /></div>
      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <p className="display text-3xl md:text-4xl lg:col-span-6">{p.intro}</p>
        <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-5 lg:col-start-8">{p.body.map((b) => <p key={b}>{b}</p>)}</div>
      </div>
      <nav aria-label="Project navigation" className="rule mt-24 pt-10">
        <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6">
          <div><p className="label">Next project</p><p className="mt-2 text-4xl font-bold tracking-tight group-hover:text-azure">{next.title}</p></div>
          <span aria-hidden className="text-3xl transition-transform group-hover:translate-x-2">→</span>
        </Link>
      </nav>
    </article>
  );
}
