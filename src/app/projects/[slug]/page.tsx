import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, portfolioData } from "@/data/portfolio";
import { ProjectCaseStudyView } from "@/components/sections/ProjectCaseStudyView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Proyek Tidak Ditemukan — iqbaldf." };
  }

  return {
    title: `${project.title} — Case Study | iqbaldf.`,
    description: project.impactMetric,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudyView slug={project.slug} />;
}
