import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import { ProjectCaseStudyView } from "@/components/ProjectCaseStudyView";

export const metadata: Metadata = {
  title: "Force Fitness | Case Study — Shourya Choure",
  description:
    "Case study for Force Fitness: a gym owner-focused management platform for tracking members, payments, finances, and daily operations.",
};

export default function ForceFitnessCaseStudyPage() {
  const project = projectsData.find((p) => p.id === "force-fitness");
  if (!project) notFound();

  return (
    <ProjectCaseStudyView
      project={project}
      prevProject={{ title: "FITMATE Case Study", href: "/projects/fitmate" }}
    />
  );
}

