import { Fragment } from "react";
import { Section } from "../section";
import { Reveal } from "../reveal";
import { useContent } from "../../context/content";

/**
 * The toolkit, set the way a 2009 Info tab set "Activities" and
 * "Interests": a grey label on the left, the items as comma separated blue
 * links on the right. No tiles, no logos.
 */
export function Stack() {
  const { skills } = useContent();
  const columns = [skills.growth, skills.engineering];

  return (
    <Section id="stack" slug="skills">
      <Reveal>
        <dl className="px-0.5">
          {columns.map((column) => (
            <div
              key={column.label}
              className="grid grid-cols-[92px_minmax(0,1fr)] gap-3 py-1 sm:grid-cols-[110px_minmax(0,1fr)]"
            >
              <dt className="text-right text-[11px]" style={{ color: "var(--grey)" }}>
                {column.label}:
              </dt>
              <dd className="text-[12px] leading-[1.6]">
                {column.groups
                  .flatMap((group) => group.items)
                  .map((item, i, all) => (
                    <Fragment key={item}>
                      <span className="fb-link">{item}</span>
                      {i < all.length - 1 ? <span style={{ color: "var(--silver)" }}>, </span> : null}
                    </Fragment>
                  ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
