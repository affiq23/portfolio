import type { Metadata } from "next";
import Image from "next/image";
import { experiences } from "../data";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <div className="wrap pb-16 pt-10 md:pb-24 md:pt-16">
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Experience</h1>
      <div className="mt-10 md:mt-14">
        {experiences.map((job) => (
          <article key={`${job.company}-${job.period}`} className="split border-t border-line py-10">
            <div className="text-[15px] text-muted">
              <p>{job.period}</p>
              <p>{job.location}</p>
            </div>
            <div>
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="text-xl font-semibold leading-snug">{job.role}</h2>
                  <p className="mt-1 text-muted">{job.company}</p>
                </div>
                <Image
                  src={job.logo}
                  alt=""
                  width={72}
                  height={72}
                  className="size-16 shrink-0 rounded-xl md:size-18 object-contain"
                />
              </div>
              {job.summary && <p className="mt-5 max-w-[65ch] leading-relaxed">{job.summary}</p>}
              {job.bullets.length > 1 ? (
                <ul className="mt-5 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-[#b5b5b5]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 max-w-[65ch] leading-relaxed">{job.bullets[0]}</p>
              )}
              {job.tags.length > 0 && (
                <p className="mt-5 text-[15px] text-muted">{job.tags.join(", ")}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
