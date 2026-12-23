import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/data/insights";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articles.find((x) => x.slug === (await params).slug);
  return { title: a?.title ?? "Article", description: a?.summary };
}
export default async function Article({ params }: Props) {
  const a = articles.find((x) => x.slug === (await params).slug);
  if (!a) notFound();
  return (
    <article className="wrap pt-12 pb-24">
      <Link href="/insights" className="label hover:text-ink">← All insights</Link>
      <p className="mt-6 label">{a.category} · {a.date}</p>
      <h1 className="mt-6 max-w-4xl text-[clamp(3rem,7vw,6.5rem)] h-bold">{a.title}</h1>
      <div className="frame mt-12 aspect-[16/9]"><Image src={a.image} alt={a.alt} fill priority sizes="100vw" className="object-cover" /></div>
      <div className="mx-auto mt-16 max-w-2xl space-y-6 text-lg leading-relaxed">{a.body.map((p) => <p key={p}>{p}</p>)}</div>
    </article>
  );
}
