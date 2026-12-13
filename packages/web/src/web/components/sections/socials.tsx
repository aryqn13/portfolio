import { Section } from "../section";
import { Reveal } from "../reveal";
import { useContent } from "../../context/content";
import { resolveIcon } from "../../config/social-icons";

/**
 * Every account, as a 2009 list: mark, name as a bold blue link, handle in
 * grey. Three columns on a desktop. No descriptions: the name says enough.
 */
export function Socials() {
  const { socials } = useContent();

  return (
    <Section id="socials" slug={`networks (${socials.length})`}>
      <Reveal>
        <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((social) => {
            const Icon = resolveIcon(social.icon);
            return (
              <li key={social.id}>
                <a
                  href={social.url}
                  target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex min-h-9 items-center gap-2 border-b px-0.5 text-[12px] hover:bg-[var(--ink-2)]"
                  style={{ borderColor: "var(--edge)" }}
                >
                  <Icon size={14} className="shrink-0" style={{ color: "var(--mark-dim)" }} />
                  <span className="fb-link shrink-0 font-bold group-hover:underline">{social.label}</span>
                  <span className="slug truncate">{social.handle}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
