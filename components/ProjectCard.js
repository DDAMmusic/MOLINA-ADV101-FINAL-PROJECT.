export default function ProjectCard({ title, description, tech, link }) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-300 p-5 dark:border-slate-700">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 flex-1">{description}</p>
      <p className="mt-3 text-sm">Built with {tech.join(", ")}</p>
      <a href={link} target="_blank" rel="noreferrer" className="mt-3 text-blue-700 underline dark:text-blue-300">
        View project
      </a>
    </article>
  );
}
