import type { Metadata } from "next";
import Image from "next/image";
export const metadata: Metadata = { title: "Studio", description: "AKSARA is an architecture and engineering studio. Our approach, process and values." };
const steps = [["Understand", "We start with the site, the brief and the people who will use the building."], ["Test", "Options are modelled early so the team can compare them honestly."], ["Resolve", "The chosen direction is developed with the engineers, not handed over to them."], ["Deliver", "We stay involved through construction so the design is built as intended."]];
const values = ["Clarity over decoration", "Structure that serves the space", "Plain explanations", "Long-term buildings"];
export default function Studio() {
  return (
    <div className="wrap pt-12 pb-24">
      <p className="label !text-azure">Studio</p>
      <h1 className="mt-6 text-[clamp(3.5rem,9vw,8rem)] h-bold">Thinking <span className="h-italic">in full.</span></h1>
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="frame aspect-[4/5] lg:col-span-5"><Image src="/images/arches.jpg" alt="Repeating arches in pale plaster" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" /></div>
        <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
          <p className="display text-3xl text-ink md:text-4xl">We bring architecture, engineering and project management into one team, so decisions are made early and kept.</p>
          <p>AKSARA works on public, residential and commercial buildings across Indonesia and Southeast Asia. Our projects are developed with engineers and contractors from the first sketch.</p>
        </div>
      </div>
      <section className="rule mt-32 pt-12">
        <h2 className="label">Process</h2>
        <ol className="mt-8 grid gap-10 md:grid-cols-4">{steps.map(([t, d], i) => <li key={t}><p className="label">0{i + 1}</p><h3 className="mt-3 text-2xl font-bold">{t}</h3><p className="mt-3 text-muted">{d}</p></li>)}</ol>
      </section>
      <section className="rule mt-24 pt-12">
        <h2 className="label">Values</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">{values.map((v) => <li key={v} className="rule py-5 text-2xl font-semibold tracking-tight">{v}</li>)}</ul>
      </section>
      <section className="rule mt-24 pt-12">
        <h2 className="label">Team</h2>
        <p className="mt-6 text-muted">Team profiles will be added here. Names, roles and photographs need to come from the studio itself.</p>
      </section>
    </div>
  );
}
