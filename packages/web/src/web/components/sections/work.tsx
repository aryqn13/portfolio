import { useState, type ReactNode } from "react";
import { Section } from "../section";
import { Marked } from "../marked";
import { Lightbox } from "../lightbox";
import { useContent } from "../../context/content";
import type { Shot } from "../../config/content";
import { groupByCompany } from "../../lib/experience";

/** Grey label on the left, value on the right: the 2009 Info tab row. */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-3 py-[3px] sm:grid-cols-[110px_minmax(0,1fr)]">
      <dt className="text-right text-[11px] leading-[1.6]" style={{ color: "var(--grey)" }}>
        {label}:
      </dt>
      <dd className="min-w-0 text-[12px] leading-[1.55]" style={{ color: "var(--silver)" }}>
        {children}
      </dd>
    </div>
  );
}

/** Proof of work as small thumbnails in a row. Click opens the shot full size. */
function Shots({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="flex flex-wrap gap-1.5">
        {shots.map((shot, i) => (
          <button
            key={`${shot.src}-${i}`}
            type="button"
            aria-label={shot.caption ?? `open screenshot ${i + 1}`}
            title={shot.caption}
            onClick={() => setOpen(i)}
            className="group border p-0.5 hover:border-[var(--mark-dim)]"
            style={{ borderColor: "var(--edge)" }}
          >
            <span className="duotone relative block h-[50px] w-[72px] overflow-hidden">
              <img src={shot.src} alt={shot.caption ?? ""} className="absolute inset-0 h-full w-full object-cover" />
            </span>
          </button>
        ))}
      </div>
      <Lightbox shots={shots} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}

/**
 * Experience as the 2009 Info tab's "Work Info": each job is a small table
 * of employer, position, time period, location and description, label left
 * in grey, value right, jobs separated by a dotted rule. No cards, no tags.
 */
export function Work() {
  const { experience, profile } = useContent();
  const jobs = groupByCompany(experience).map((group) => group.jobs[0]);

  return (
    <Section id="work" slug="work info">
      <div>
        {jobs.map((job, i) => (
          <dl key={`${job.company}-${job.role}`} className={i ? "dotted-top mt-2.5 pt-2.5" : ""}>
            <Row label="employer">
              {job.current && profile.companyUrl && job.company === profile.company ? (
                <a href={profile.companyUrl} target="_blank" rel="noreferrer" className="fb-link font-bold">
                  {job.company}
                </a>
              ) : (
                <span className="font-bold" style={{ color: "var(--mark)" }}>
                  {job.company}
                </span>
              )}
            </Row>
            <Row label="position">{job.role}</Row>
            <Row label="time period">{job.period}</Row>
            {job.location ? <Row label="location">{job.location}</Row> : null}
            {job.points.length ? (
              <Row label="description">
                {job.points.map((point) => (
                  <p key={point.slice(0, 24)}>
                    <Marked>{point}</Marked>
                  </p>
                ))}
              </Row>
            ) : null}
            {job.shots?.length ? (
              <Row label="photos">
                <Shots shots={job.shots} />
              </Row>
            ) : null}
          </dl>
        ))}
      </div>
    </Section>
  );
}
