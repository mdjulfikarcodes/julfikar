import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { portfolio } from "@/data/portfolio";
import ProjectDetails from "@/components/ProjectDetails";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolio.projects.find((item) => item.slug === slug);
  return {
    title: project ? project.name : "Project Not Found",
    description: project?.description,
  };
}

export default async function ProjectDetailsPage({ params }: Props) {
  const { slug } = await params;
  const project = portfolio.projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl !== "#");

  return <ProjectDetails project={project} hasLiveDemo={hasLiveDemo} />;
}
