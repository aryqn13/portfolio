import type { ReactNode } from "react";
import { PageShell } from "../components/page-shell";
import { Company } from "../components/sidebar";
import { Composer, Story, VisitorPosts } from "../components/wall";
import { Marked } from "../components/marked";
import { useContent } from "../context/content";

/** One row of the Info table: grey label on the left, value on the right. */
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-3 py-1 sm:grid-cols-[110px_minmax(0,1fr)]">
      <dt className="text-right text-[11px]" style={{ color: "var(--grey)" }}>
        {label}:
      </dt>
      <dd className="text-[12px]" style={{ color: "var(--silver)" }}>
        {children}
      </dd>
    </div>
  );
}

/**
 * The profile. The old Wall and Info tabs, merged: who I am and where I
 * work at the top, as the Info tab's table, then a short wall under it.
 * Friends live in the sidebar.
 */
export default function Home() {
  const { profile, positioning, bio, education } = useContent();

  return (
    <PageShell label="Home" info={false}>
      <h2 className="fb-box-head text-[12px]">information</h2>
      <dl className="px-0.5 pt-2.5">
        <Fact label="works at">
          <Company />, {profile.role}
          <span className="slug ml-1.5">since {profile.since}</span>
        </Fact>
        <Fact label="job title">Growth Engineer</Fact>
        <Fact label="education">
          {education.degree}, {education.period.split(" to ").pop()}
        </Fact>
        <Fact label="current city">{profile.location}</Fact>
      </dl>

      <h2 className="fb-box-head mt-5 text-[12px]">about me</h2>
      <div className="space-y-2 px-0.5 pt-2.5">
        {bio.map((paragraph) => (
          <p
            key={paragraph.slice(0, 24)}
            className="max-w-[68ch] text-[12px] leading-[1.6]"
            style={{ color: "var(--silver)" }}
          >
            <Marked>{paragraph}</Marked>
          </p>
        ))}
      </div>

      <h2 className="fb-box-head mt-5 text-[12px]">wall</h2>
      <div className="pt-2.5">
        <Composer />
      </div>

      <ul className="mt-3">
        <Story text={positioning.join(" ")} meta="status" />


        <VisitorPosts limit={3} />
      </ul>
    </PageShell>
  );
}
