import SectionTitle from "../../components/SectionTitle";
import ProjectList from "../../components/ProjectList";
import { projects } from "../../data/projects";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <section>
      <SectionTitle text="Projects" />
      <ProjectList projects={projects} />
    </section>
  );
}
