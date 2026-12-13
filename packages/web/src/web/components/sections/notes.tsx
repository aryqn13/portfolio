import { Section } from "../section";
import { Reveal } from "../reveal";
import { useContent } from "../../context/content";

/**
 * The blogs, embedded. Each post is a 2009 shared-link attachment: its real
 * cover (printed in the site's navy duotone, the original on hover), the
 * publication in grey, the title in bold blue, the subtitle and a meta line.
 * The whole attachment is the link, so the post feels like it lives here and
 * opens on Substack. One below the other.
 */
export function Notes() {
  const { notes, writing } = useContent();

  return (
    <Section id="notes" slug="notes">
      <ul className="space-y-3">
        {notes.map((note, i) => (
          <li key={note.url}>
            <Reveal delay={i * 0.05}>
              <a
                href={note.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${note.title}, on Substack`}
                className="group flex flex-col border transition-colors hover:border-[var(--edge-hi)] hover:bg-[var(--ink-2)] sm:flex-row"
                style={{ borderColor: "var(--edge)" }}
              >
                <span className="duotone relative block aspect-[3/2] overflow-hidden sm:w-[220px] sm:shrink-0">
                  <img src={note.cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
                </span>
                <span className="flex min-w-0 flex-col justify-center px-3 py-2.5 sm:px-4">
                  <span className="slug block">{note.publication}</span>
                  <span className="block text-[15px] font-bold leading-tight group-hover:underline" style={{ color: "var(--mark)" }}>
                    {note.title}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-[1.45]" style={{ color: "var(--silver)" }}>
                    {note.subtitle}
                  </span>
                  <span className="slug mt-1 block">
                    {note.date} · {note.minutes} min read
                  </span>
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      {writing.length ? (
        <p className="slug mt-2">
          more on{" "}
          {writing.map((entry, i) => (
            <span key={entry.name}>
              <a href={entry.url} target="_blank" rel="noreferrer" className="fb-link">
                {entry.name}
              </a>
              {i < writing.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      ) : null}
    </Section>
  );
}
