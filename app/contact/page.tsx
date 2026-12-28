import type { Metadata } from "next";
import { links } from "../data";

export const metadata: Metadata = { title: "Contact" };

const field =
  "mt-2 block w-full rounded-lg border border-[#8a8a8a] bg-white px-4 py-3 text-base font-normal transition-colors hover:border-ink";

const direct = [
  { label: "Email", text: links.email, href: `mailto:${links.email}` },
  { label: "LinkedIn", text: "Affiq Mohammed", href: links.linkedin },
  { label: "GitHub", text: "affiq23", href: links.github },
];

export default function ContactPage() {
  return (
    <div className="wrap pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="grid gap-x-16 gap-y-12 md:grid-cols-[2fr_3fr]">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Contact
          </h1>
          <p className="mt-4 text-lg text-muted">Feel free to reach out!</p>
          <dl className="mt-10 space-y-5">
            {direct.map(({ label, text, href }) => (
              <div key={label}>
                <dt className="text-[15px] text-muted">{label}</dt>
                <dd>
                  <a
                    href={href}
                    className="link inline-block py-1 font-medium [overflow-wrap:anywhere]"
                  >
                    {text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          action="https://formspree.io/f/mldbaqqd"
          method="POST"
          className="space-y-6"
        >
          <label className="block font-medium">
            Name
            <input type="text" name="name" autoComplete="name" required className={field} />
          </label>
          <label className="block font-medium">
            Email
            <input type="email" name="email" autoComplete="email" required className={field} />
          </label>
          <label className="block font-medium">
            Message
            <textarea name="message" rows={6} required className={field} />
          </label>
          <button
            type="submit"
            className="h-12 rounded-full bg-ink px-6 font-medium text-white transition-colors hover:bg-accent"
          >
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}
