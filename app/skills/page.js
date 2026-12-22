import SectionTitle from "../../components/SectionTitle";
import SkillBadge from "../../components/SkillBadge";
import Button from "../../components/Button";
import { skills } from "../../data/skills";

export const metadata = { title: "Skills and resume" };

export default function Skills() {
  return (
    <section>
      <SectionTitle text="Skills and resume" />
      <ul className="mb-8 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <SkillBadge key={skill} name={skill} />
        ))}
      </ul>
      <Button href="/resume.pdf" label="View resume" primary />
    </section>
  );
}
