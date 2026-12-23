import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <section className="wrap grid gap-14 pt-12 pb-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pt-16">
        <Hero>
          <div>
            <p className="hero-fade label flex items-center gap-4 !text-azure"><span className="h-px w-10 bg-azure" />Architecture &amp; engineering</p>
            <h1 className="mt-8 text-[clamp(4rem,9vw,8.5rem)] h-bold">
              <span className="block overflow-hidden"><span className="hero-line block">Structure,</span></span>
              <span className="block overflow-hidden"><span className="hero-line block h-italic">considered.</span></span>
            </h1>
            <p className="hero-fade mt-8 max-w-xl text-lg text-muted leading-relaxed">We design and engineer buildings that feel effortless to be in — and are built to hold up for decades.</p>
            <div className="hero-fade mt-10 flex flex-wrap items-center gap-8">
              <Link href="/projects" className="btn">View our projects <ArrowUpRight size={18} /></Link>
              <Link href="/expertise" className="btn-line">Our expertise <ArrowRight size={16} /></Link>
            </div>
            <ul className="hero-fade mt-14 border-t border-line">
              {services.slice(0, 3).map((s) => (
                <li key={s.slug}><Link href={`/expertise#${s.slug}`} className="group flex items-center gap-4 border-b border-line py-5">
                  <span className="label w-8">{s.num}</span>
                  <span className="flex-1 text-xl font-bold tracking-tight">{s.title}</span>
                  <span className="hidden text-sm text-muted sm:block">{s.tag}</span>
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
                </Link></li>
              ))}
            </ul>
          </div>
        </Hero>

        <div className="relative">
          <div className="hero-img frame aspect-[4/5] lg:aspect-[0.95] rounded-[28px]">
            <Image src="/images/corridor.jpg" alt="A long white corridor lined with receding arches" fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <div className="hero-card absolute -top-6 -left-4 w-36 rounded-3xl bg-mint p-5 md:w-44 md:-left-10">
            <p className="font-serif text-5xl leading-none">Aa</p>
            <p className="label mt-12 !text-ink">Selected works<br />2016 — 2026</p>
          </div>
          <div className="hero-card absolute bottom-6 left-4 right-4 flex items-center justify-between gap-4 rounded-3xl bg-white p-5 shadow-xl shadow-ink/10 md:bottom-10 md:left-auto md:right-auto md:w-[80%] md:-translate-x-[10%] md:left-[10%] md:p-6">
            <div><p className="label !text-azure">Featured project</p><p className="mt-1 text-xl font-bold md:text-2xl">The Arc Pavilion</p><p className="text-sm text-muted">A quiet gallery sequence in East Jakarta</p></div>
            <Link href="/projects/the-arc-pavilion" aria-label="View The Arc Pavilion" className="grid size-14 shrink-0 place-items-center rounded-full bg-azure text-white transition-transform hover:scale-105"><ArrowUpRight size={22} /></Link>
          </div>
          <span className="label absolute top-5 right-5 rounded-full bg-white px-4 py-2 !text-ink">Jakarta — Singapore</span>
        </div>
      </section>

      <section className="wrap rule py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-tight lg:col-span-5 md:text-5xl">A studio that <span className="h-italic">thinks in full.</span></h2>
          <p className="text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">AKSARA brings architecture, structure and project management into one conversation. Decisions are made early, explained plainly, and carried through to the building.</p>
        </div>
      </section>

      <section className="wrap pb-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Selected projects</h2>
          <Link href="/projects" className="btn-line hidden sm:inline-flex">All projects <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">{projects.map((p, i) => <ProjectCard key={p.slug} p={p} className={i % 2 ? "md:mt-24" : ""} />)}</div>
      </section>

      <section className="wrap rule grid gap-6 py-20 md:grid-cols-[1fr_auto] md:items-center">
        <div><h2 className="text-4xl font-bold tracking-tight">Planning something <span className="h-italic">to build?</span></h2><p className="mt-4 text-muted">Tell us about the site, the brief and the timeline.</p></div>
        <Link href="/contact" className="btn justify-self-start md:justify-self-end">Start a project <ArrowUpRight size={18} /></Link>
      </section>
    </>
  );
}
