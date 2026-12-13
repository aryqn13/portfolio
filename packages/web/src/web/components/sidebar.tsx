import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { Pencil } from "lucide-react";
import { Lightbox } from "./lightbox";
import { Portrait } from "./portrait";
import { useContent } from "../context/content";
import { resolveIcon } from "../config/social-icons";

/** A sidebar box: pale blue header strip, optional link on the right. */
export function Box({
  title,
  action,
  children,
}: {
  title: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mt-3">
      <h2 className="fb-box-head">
        <span>{title}</span>
        {action ? <span className="font-normal">{action}</span> : null}
      </h2>
      <div className="fb-box-body">{children}</div>
    </section>
  );
}

/** A label and value pair, stacked, as in the poster's Information box. */
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-2 first:mt-0">
      <dt className="text-[11px]" style={{ color: "var(--grey)" }}>
        {label}:
      </dt>
      <dd className="text-[11px]" style={{ color: "var(--silver)" }}>
        {children}
      </dd>
    </div>
  );
}

/** The company, linked when there is a URL for it. */
export function Company() {
  const { profile } = useContent();
  if (!profile.companyUrl) return <span className="font-bold">{profile.company}</span>;
  return (
    <a href={profile.companyUrl} target="_blank" rel="noreferrer" className="fb-link font-bold">
      {profile.company}
    </a>
  );
}

/**
 * The platforms, as a 2009 profile listed Networks: a plain list, a small
 * mark, the name as a blue link and the handle in grey. Pictures were tried
 * twice (dark logo tiles, then default silhouettes) and both read as
 * pretend people. A platform is a network you belong to, not a friend.
 */
export function NetworkList({ limit }: { limit?: number }) {
  const { socials } = useContent();
  const list = limit ? socials.slice(0, limit) : socials;

  return (
    <ul className="space-y-1.5">
      {list.map((social) => {
        const Icon = resolveIcon(social.icon);
        return (
          <li key={social.id}>
            <a
              href={social.url}
              target={social.url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="group flex min-h-6 items-center gap-2"
            >
              <Icon size={12} className="shrink-0" style={{ color: "var(--mark-dim)" }} />
              <span className="fb-link shrink-0 font-bold group-hover:underline">{social.label}</span>
              <span className="slug truncate">{social.handle}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The left column on every page, in the poster's order: portrait, links,
 * the quote box, Information, Networks. The profile page shows its own
 * Information in the main column, so it passes `info={false}`.
 */
export function Sidebar({ info = true, networks = true }: { info?: boolean; networks?: boolean }) {
  const { profile, photos, resumes, socials } = useContent();
  const [front, setFront] = useState(0);
  const [viewing, setViewing] = useState<number | null>(null);

  const photo = photos[front % Math.max(photos.length, 1)];
  const shots = photos.map((p) => ({ src: p.src, caption: p.alt }));
  const cv = resumes[0];

  return (
    <aside className="w-full text-[11px]">
      {photo ? (
        <button
          type="button"
          onClick={() => setFront((i) => (i + 1) % photos.length)}
          aria-label={photos.length > 1 ? "Next photo" : profile.name}
          className="group hidden w-full border p-1 md:block"
          style={{ borderColor: "var(--edge-hi)", background: "var(--ink)" }}
        >
          <Portrait photo={photo} alt={photo.alt ?? profile.name} className="aspect-[4/5] w-full" />
        </button>
      ) : null}

      <div className="mt-1.5 space-y-0.5">
        {photos.length > 1 ? (
          <button type="button" className="fb-link block text-left" onClick={() => setViewing(front)}>
            view photos of me ({photos.length})
          </button>
        ) : null}
        {cv ? (
          <a href={cv.href} target="_blank" rel="noreferrer" className="fb-link block">
            download my CV
          </a>
        ) : null}
      </div>

      <div
        className="mt-3 flex gap-2 border p-2.5"
        style={{ borderColor: "var(--edge)", background: "var(--ink)" }}
      >
        <p className="flex-1 leading-[1.45]" style={{ color: "var(--silver)" }}>
          {profile.tagline}
        </p>
        <Pencil size={10} className="mt-0.5 shrink-0" style={{ color: "var(--mark-dim)" }} />
      </div>

      {info ? (
        <Box title="information">
          <dl>
            <Row label="works at">
              <Company />, {profile.role}
            </Row>
            <Row label="current city">{profile.location}</Row>
          </dl>
        </Box>
      ) : null}

      {networks ? (
        <Box
          title="networks"
          action={
            socials.length > 7 ? (
              <Link to="/elsewhere" className="fb-link">
                see all ({socials.length})
              </Link>
            ) : null
          }
        >
          <NetworkList limit={7} />
        </Box>
      ) : null}

      <Lightbox
        shots={shots}
        index={viewing}
        onClose={() => setViewing(null)}
        onIndex={setViewing}
      />
    </aside>
  );
}
