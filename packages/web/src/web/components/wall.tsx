import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { Loader2, Pencil } from "lucide-react";
import { useContent } from "../context/content";
import { Portrait } from "./portrait";
import { useGuestbook, useSignGuestbook } from "../queries/guestbook";

/**
 * Building blocks for the wall: a story with an avatar, a one-line activity
 * row with a small icon, the composer, and the poster's wordmark break.
 */

const fmt = (date: Date | string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** Grey silhouette for anyone who is not the owner. */
function Initial({ name }: { name: string }) {
  return (
    <span
      className="flex h-[50px] w-[50px] shrink-0 items-center justify-center text-[18px] font-bold"
      style={{ background: "var(--ink-4)", color: "var(--mark-dim)" }}
      aria-hidden
    >
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

function OwnerAvatar() {
  const { photos, profile } = useContent();
  const photo = photos[0];
  if (!photo) return <Initial name={profile.name} />;
  return <Portrait photo={photo} extraZoom={1.3} className="h-[50px] w-[50px] shrink-0" />;
}

/** A full post: avatar, bold blue name, the text, an attachment, a meta line. */
export function Story({
  who,
  text,
  children,
  meta,
}: {
  /** Omit for the owner. */
  who?: { name: string; href?: string };
  text: ReactNode;
  children?: ReactNode;
  meta?: ReactNode;
}) {
  const { profile } = useContent();
  const name = who?.name ?? profile.name.toLowerCase();

  return (
    <li className="flex gap-2.5 border-t py-3" style={{ borderColor: "var(--edge)" }}>
      {who ? <Initial name={who.name} /> : <OwnerAvatar />}
      <div className="min-w-0 flex-1 text-[12px] leading-[1.5]">
        <p style={{ color: "var(--silver)" }}>
          {who?.href ? (
            <a href={who.href} target="_blank" rel="noreferrer nofollow" className="fb-link font-bold">
              {name}
            </a>
          ) : (
            <Link to={who ? "/elsewhere#guestbook" : "/about"} className="fb-link font-bold">
              {name}
            </Link>
          )}{" "}
          {text}
        </p>
        {children ? <div className="mt-2">{children}</div> : null}
        {meta ? (
          <p className="slug mt-1.5 flex flex-wrap items-center gap-x-1.5">{meta}</p>
        ) : null}
      </div>
    </li>
  );
}

/** The short activity rows: small icon, owner's name, one line. */
export function Activity({
  icon,
  meta,
  children,
}: {
  icon: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
}) {
  const { profile } = useContent();
  return (
    <li
      className="flex items-start gap-2.5 border-t py-2.5 text-[12px]"
      style={{ borderColor: "var(--edge)" }}
    >
      <span
        className="flex w-[50px] shrink-0 justify-end pt-0.5"
        style={{ color: "var(--mark-dim)" }}
        aria-hidden
      >
        {icon}
      </span>
      <p style={{ color: "var(--silver)" }}>
        <Link to="/about" className="fb-link font-bold">
          {profile.name.toLowerCase()}
        </Link>{" "}
        {children}
        {meta ? <span className="slug ml-1.5">{meta}</span> : null}
      </p>
    </li>
  );
}

/** The poster's title card, dropped into the middle of the feed. */
export function Wordmark({ children }: { children: string }) {
  return (
    <li className="border-t py-10 text-center" style={{ borderColor: "var(--edge)" }}>
      <span
        className="wordmark text-[clamp(26px,5vw,38px)]"
        style={{ color: "var(--black)" }}
      >
        {children}
      </span>
    </li>
  );
}

/**
 * "Write something..." It signs the guestbook, which is exactly what a wall
 * post is. Name and link only appear once you start typing.
 */
export function Composer() {
  const { profile } = useContent();
  const sign = useSignGuestbook();
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [done, setDone] = useState(false);
  const engaged = message.length > 0;
  const ready = name.trim().length > 0 && message.trim().length >= 2;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    sign.mutate(
      { name: name.trim(), message: message.trim(), link: link.trim() || undefined },
      {
        onSuccess: () => {
          setMessage("");
          setLink("");
          setDone(true);
        },
      },
    );
  };

  return (
    <form
      onSubmit={submit}
      className="border p-2.5"
      style={{ borderColor: "var(--edge)", background: "var(--ink-2)" }}
    >
      <p className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color: "var(--mark)" }}>
        <Pencil size={11} /> write on {profile.name.toLowerCase()}'s wall
      </p>
      <label htmlFor="wall-message" className="sr-only">
        message
      </label>
      <textarea
        id="wall-message"
        aria-label="Message"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          setDone(false);
        }}
        maxLength={280}
        rows={engaged ? 3 : 1}
        placeholder="write something... a hello, a film rec, a hot take."
        className="fb-input mt-2 resize-none"
      />

      {engaged ? (
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div>
            <label htmlFor="wall-name" className="sr-only">
              Your name
            </label>
            <input
              id="wall-name"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              placeholder="your name"
              className="fb-input"
            />
          </div>
          <div>
            <label htmlFor="wall-link" className="sr-only">
              Your link (optional)
            </label>
            <input
              id="wall-link"
              aria-label="Your link (optional)"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              maxLength={120}
              placeholder="your link (optional)"
              className="fb-input"
            />
          </div>
        </div>
      ) : null}

      <div className="mt-2 flex items-center justify-end gap-3">
        {sign.isError ? (
          <span className="text-[11px]" style={{ color: "var(--destructive)" }}>
            {sign.error instanceof Error ? sign.error.message : "couldn't post that. try again?"}
          </span>
        ) : done ? (
          <span className="text-[11px]" style={{ color: "var(--grey-hi)" }}>
            posted. thanks for stopping by.
          </span>
        ) : engaged ? (
          <span className="slug">{message.length}/280</span>
        ) : null}
        <button type="submit" className="fb-btn min-h-[26px]" disabled={sign.isPending || !ready}>
          {sign.isPending ? <Loader2 size={11} className="animate-spin" /> : null}
          post
        </button>
      </div>
    </form>
  );
}

/** The latest few visitor posts, rendered as stories. */
export function VisitorPosts({ limit = 3, empty }: { limit?: number; empty?: string }) {
  const { profile } = useContent();
  const entries = useGuestbook();
  const list = (entries.data ?? []).slice(0, limit);

  if (!list.length && empty && !entries.isLoading) {
    return (
      <li className="border-t py-4 text-[12px]" style={{ borderColor: "var(--edge)", color: "var(--grey-hi)" }}>
        {empty}
      </li>
    );
  }

  return (
    <>
      {list.map((entry) => (
        <Story
          key={entry.id}
          who={{
            name: entry.name,
            href: entry.link
              ? entry.link.startsWith("http")
                ? entry.link
                : `https://${entry.link}`
              : undefined,
          }}
          text={
            <>
              <span style={{ color: "var(--grey)" }}>wrote on {profile.name.toLowerCase()}'s wall:</span>{" "}
              <span className="whitespace-pre-line">{entry.message}</span>
            </>
          }
          meta={fmt(entry.createdAt)}
        />
      ))}
    </>
  );
}
