import type { Metadata } from "next";
import { ProjectFilter } from "@/components/ProjectFilter";
export const metadata: Metadata = { title: "Projects", description: "Architecture, structural engineering, masterplanning and interior projects by AKSARA." };
export default function Projects() {
  return (
    <div className="wrap pt-12 pb-24">
      <p className="label !text-azure">Portfolio</p>
      <h1 className="mt-6 text-[clamp(3.5rem,9vw,8rem)] h-bold">Our <span className="h-italic">projects.</span></h1>
      <div className="mt-16"><ProjectFilter /></div>
    </div>
  );
}
