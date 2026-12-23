"use client";
import { useState } from "react";
import { projectCategories, projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
export function ProjectFilter() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button key={c} aria-pressed={active === c} onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${active === c ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{c}</button>
        ))}
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {list.map((p, i) => <ProjectCard key={p.slug} p={p} className={i % 2 ? "md:mt-24" : ""} />)}
      </div>
      {list.length === 0 && <p className="mt-12 text-muted">No projects in this category yet.</p>}
    </>
  );
}
