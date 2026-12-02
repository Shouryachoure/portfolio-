"use client";

import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";

const WORKS: WorksWheelItem[] = [
  {
    title: "Cypher OS",
    image: "/projects/cypher-os.svg",
    href: "/projects/cypher-os",
  },
  {
    title: "LifeLink",
    image: "/projects/lifelink.svg",
    href: "/projects/lifelink",
  },
  {
    title: "FitMate",
    image: "/projects/fitmate.svg",
    href: "#projects",
  },
  {
    title: "Force Fitness",
    image: "/projects/force-fitness.svg",
    href: "#projects",
  },
  {
    title: "Midnight Builds",
    image: "/projects/midnight-builds.svg",
    href: "https://midnightbuildsdev.ai.studio/",
  },
];

export default function WorksWheelDemo() {
  return (
    <div className="bg-background text-foreground h-screen w-full">
      <WorksWheel items={WORKS} label="Works '26" action="View" />
    </div>
  );
}

