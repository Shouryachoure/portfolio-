import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import { ProjectCaseStudyView } from "@/components/ProjectCaseStudyView";

export const metadata: Metadata = {
  title: "FITMATE | Case Study — Shourya Choure",
  description:
    "Case study for FITMATE: a fitness and structured nutrition management platform built with React, TypeScript, and Supabase.",
};

export default function FitMateCaseStudyPage() {
  const project = projectsData.find((p) => p.id === "fitmate");
  if (!project) notFound();

  return (
    <ProjectCaseStudyView
      project={project}
      prevProject={{ title: "LifeLink Case Study", href: "/projects/lifelink" }}
      nextProject={{ title: "Force Fitness Case Study", href: "/projects/force-fitness" }}
    />
  );
}

