import SectionTitle from "../../components/SectionTitle";
import { profile } from "../../data/profile";

export const metadata = { title: "About" };

export default function About() {
  return (
    <div className="space-y-10">
      <section>
        <SectionTitle text="About me" />
        <p className="max-w-prose">{profile.bio}</p>
      </section>
      <section>
        <SectionTitle text="Education" />
        <ul className="space-y-2">
          {profile.education.map((item) => (
            <li key={item.school}>
              <strong>{item.school}</strong>, {item.detail}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <SectionTitle text="Career goals" />
        <p className="max-w-prose">{profile.goals}</p>
      </section>
    </div>
  );
}
