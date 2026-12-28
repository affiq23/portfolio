type Props = { title: string; github: string; demo: string | null };

export default function ProjectLinks({ title, github, demo }: Props) {
  return (
    <div className="flex gap-6 font-medium">
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} live site`}
          className="link py-2"
        >
          Live site
        </a>
      )}
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} on GitHub`}
        className="link py-2"
      >
        GitHub
      </a>
    </div>
  );
}
