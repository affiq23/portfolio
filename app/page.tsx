import Image from "next/image";
import Link from "next/link";
import AlbumCarousel from "./components/album-carousel";
import { listening, skills } from "./data";

const facts = [
  {
    label: "Experience",
    place: "Citi",
    location: "Irving, TX",
    title: "Software Engineer",
    dates: "July 2026 – Present",
  },
  {
    label: "Education",
    place: "University of Texas at Dallas",
    location: "Richardson, TX",
    title: "Bachelor of Science in Computer Science",
    dates: "Aug 2022 – May 2026",
  },
];

export default function Home() {
  return (
    <div className="wrap pb-12 md:pb-20">
      <section className="flex flex-col gap-8 pb-20 pt-8 md:flex-row md:items-center md:justify-between md:gap-12 md:pb-28 md:pt-20">
        <Image
          src="/affiq-portrait.jpg"
          alt="Affiq Mohammed in a graduation gown"
          width={580}
          height={580}
          loading="eager"
          className="size-28 shrink-0 rounded-2xl object-cover md:order-last md:size-60 lg:size-72"
        />
        <div>
          <h1 className="font-display text-[8.6vw] font-bold leading-[1.05] tracking-tight md:text-[min(8vw,5.25rem)]">
            Affiq
            <br />
            Mohammed
          </h1>
          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
            I&apos;m a software engineer at Citi. I like building full-stack apps and learning new things.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 font-medium">
            <Link
              href="/projects"
              className="flex h-12 items-center rounded-full bg-ink px-6 text-white transition-colors hover:bg-accent"
            >
              See my projects
            </Link>
            <Link href="/contact" className="link py-2">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {facts.map((fact) => (
        <section key={fact.label} className="split border-t border-line py-8">
          <h2 className="text-muted">{fact.label}</h2>
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-6">
              <p className="text-lg font-semibold leading-snug">{fact.place}</p>
              <p className="shrink-0">{fact.location}</p>
            </div>
            <div className="flex items-baseline justify-between gap-6 text-[15px] italic text-muted">
              <p>{fact.title}</p>
              <p className="shrink-0">{fact.dates}</p>
            </div>
          </div>
        </section>
      ))}

   

      <section className="split border-t border-line py-8">
        <h2 className="text-muted">Skills</h2>
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
          {skills.map((group) => (
            <div key={group.label}>
              <h3 className="font-semibold">{group.label}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1">
                {group.items.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-3">
                    <Image
                      src={skill.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="size-5 shrink-0 rounded-sm object-contain"
                    />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {listening.length > 0 && (
        <section className="split border-t border-line py-8">
          <h2 className="text-muted">Listening to</h2>
          <AlbumCarousel albums={listening} />
        </section>
      )}
    </div>
  );
}
