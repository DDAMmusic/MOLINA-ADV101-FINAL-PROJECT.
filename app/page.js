import Image from "next/image";
import Button from "../components/Button";
import { profile } from "../data/profile";

export default function Home() {
  return (
    <section className="flex flex-col-reverse items-start gap-10 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-xl text-blue-700 dark:text-blue-300">{profile.role}</p>
        <p className="mt-4 max-w-md">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/projects" label="View projects" primary />
          <Button href="/contact" label="Contact me" />
        </div>
      </div>
      <Image src="/avatar.svg" alt={`Avatar of ${profile.name}`} width={224} height={224} unoptimized className="rounded-full" />
    </section>
  );
}
