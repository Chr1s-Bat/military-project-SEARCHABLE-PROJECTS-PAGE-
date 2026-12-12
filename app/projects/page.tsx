import ProjectSearch from "@/components/project-search";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main>
      <p className="tag">Command Center</p>
      <h1>Operations (Projects)</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}
