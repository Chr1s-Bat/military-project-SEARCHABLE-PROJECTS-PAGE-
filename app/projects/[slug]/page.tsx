import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <p className="tag">Mission Briefing</p>
      <h1>OP {project.codename}</h1>
      <h2>{project.title}</h2>
      <p>
        Branch: {project.branch} · Status: {project.status}
      </p>
      <p>{project.summary}</p>
      <FavoriteButton key={project.slug} />
      <p>
        <Link href="/projects">← Back to all operations</Link>
      </p>
    </main>
  );
}
