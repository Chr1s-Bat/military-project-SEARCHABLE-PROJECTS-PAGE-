"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const text = query.trim().toLowerCase();

  const results = projects.filter((project) =>
    `${project.codename} ${project.title} ${project.branch}`
      .toLowerCase()
      .includes(text),
  );

  return (
    <section>
      <label htmlFor="search">Search operations</label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type a codename, title or branch"
      />

      {results.length === 0 ? (
        <p className="empty">No projects found.</p>
      ) : (
        <ul className="list">
          {results.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="card">
                <strong>OP {project.codename}</strong>
                <span>{project.title}</span>
                <small>
                  {project.branch} · {project.status}
                </small>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
