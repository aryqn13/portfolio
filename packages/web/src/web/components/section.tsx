import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { cn } from "../lib/utils";

interface SectionProps {
  id: string;
  /** Legacy index from the old numbered layout. No longer rendered. */
  reel?: string;
  /** Short label for the box header, e.g. "Experience". */
  slug: string;
  /** Optional bold line under the strip. Most boxes do without. */
  title?: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Every block in the main column is a profile box: a pale blue strip with the
 * label in bold blue, then the title as a plain bold line and the lead in
 * grey under it. Same anatomy as the sidebar boxes, one size up.
 */
export function Section({ id, slug, title, lead, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("relative scroll-mt-16 py-4", className)}>
      <Reveal>
        <h2 className="fb-box-head text-[12px]">{slug}</h2>
        {title || lead ? (
          <div className="px-0.5 pt-2.5 pb-3">
            {title ? (
              <p className="text-[13px] font-bold" style={{ color: "var(--white)" }}>
                {title}
              </p>
            ) : null}
            {lead ? (
              <div
                className="max-w-[70ch] text-[12px] leading-[1.5]"
                style={{ color: "var(--grey-hi)" }}
              >
                {lead}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="pb-3" />
        )}
      </Reveal>

      {children}
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-block border px-1.5 py-px text-[11px]"
      style={{ color: "var(--mark)", borderColor: "var(--edge)", background: "var(--ink-3)" }}
    >
      {children}
    </span>
  );
}
