"use client";
import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const visible = useMemo(
    () => projects.filter((p) => category === "All" || p.category === category),
    [projects, category]
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={c === category}
            className={`rounded-full border px-4 py-1 ${c === category ? "border-blue-700 bg-blue-700 text-white" : "border-current"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((p) => (
          <ProjectCard key={p.id} {...p} />
        ))}
      </div>
    </>
  );
}
