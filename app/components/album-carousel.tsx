"use client";
import Image from "next/image";
import { useState } from "react";
import type { Album } from "../data";

const button =
  "grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-ink";

function Arrow({ d }: { d: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

/** Shows three albums at a time (two on phones) and loops around at either end. */
export default function AlbumCarousel({ albums }: { albums: Album[] }) {
  const [start, setStart] = useState(0);
  const move = (step: number) => setStart((i) => (i + step + albums.length) % albums.length);
  const ordered = [...albums.slice(start), ...albums.slice(0, start)];

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Albums">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {ordered.map(({ album, artist, url, cover }, i) => (
          <li key={url} className={i < 2 ? "" : i === 2 ? "hidden sm:block" : "hidden"}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${album} by ${artist} on Spotify`}
              className="group block"
            >
              <Image
                src={cover}
                alt=""
                width={640}
                height={640}
                unoptimized
                loading="eager"
                className="aspect-square w-full rounded-lg bg-line"
              />
              <span className="mt-3 block font-semibold leading-snug transition-colors group-hover:text-accent">
                {album}
              </span>
              <span className="mt-1 block text-[15px] italic text-muted">{artist}</span>
            </a>
          </li>
        ))}
      </ul>
      {albums.length > 2 && (
        <div className={`mt-5 flex gap-3 ${albums.length === 3 ? "sm:hidden" : ""}`}>
          <button type="button" onClick={() => move(-1)} aria-label="Previous album" className={button}>
            <Arrow d="m15 18-6-6 6-6" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next album" className={button}>
            <Arrow d="m9 18 6-6-6-6" />
          </button>
        </div>
      )}
    </div>
  );
}
