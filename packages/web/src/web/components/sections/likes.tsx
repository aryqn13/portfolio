import type { ReactNode } from "react";
import { Section } from "../section";
import { Reveal } from "../reveal";
import { useContent } from "../../context/content";
import { resolveIcon } from "../../config/social-icons";

/** Grey label on the left, content on the right: the 2009 Info tab row. */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-3 py-1.5 sm:grid-cols-[110px_minmax(0,1fr)]">
      <dt className="pt-0.5 text-right text-[11px]" style={{ color: "var(--grey)" }}>
        {label}:
      </dt>
      <dd className="min-w-0 text-[12px]" style={{ color: "var(--silver)" }}>
        {children}
      </dd>
    </div>
  );
}

/**
 * Likes, set the way a 2009 Info tab set Favorite Movies and Favorite
 * Music: label left, the things themselves right. Movies are posters with a
 * caption, and music is where it is played, as plain blue links.
 */
export function Likes() {
  const { favouriteFilms, musicIntro, socials } = useContent();
  const music = ["lastfm", "spotify"]
    .map((id) => socials.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <Section id="likes" slug="likes">
      <Reveal>
        <dl className="px-0.5">
          <Row label="favorite movies">
            <ul className="flex flex-wrap gap-2.5">
              {favouriteFilms.map((film) => (
                <li key={film.title} className="w-[58px]">
                  <a href={film.url} target="_blank" rel="noreferrer" title={`${film.title} (${film.year}). ${film.note}`} className="group block">
                    <span className="block border p-0.5" style={{ borderColor: "var(--edge)" }}>
                      <span className="duotone relative block aspect-[2/3] overflow-hidden">
                        <img src={film.poster} alt={film.title} className="absolute inset-0 h-full w-full object-cover" />
                      </span>
                    </span>
                    <span className="fb-link mt-0.5 block truncate text-[11px] leading-tight">{film.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="favorite music">
            <p>
              {musicIntro}{" "}
              {music.map((m, i) => {
                const Icon = resolveIcon(m.icon);
                return (
                  <span key={m.id} className="inline-flex items-center gap-1 pr-2">
                    {i === 0 ? <span style={{ color: "var(--grey)" }}>on </span> : null}
                    <Icon size={11} style={{ color: "var(--mark-dim)" }} />
                    <a href={m.url} target="_blank" rel="noreferrer" className="fb-link font-bold">
                      {m.label}
                    </a>
                  </span>
                );
              })}
            </p>
          </Row>
        </dl>
      </Reveal>
    </Section>
  );
}
