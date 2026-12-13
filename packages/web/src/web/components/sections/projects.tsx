import { Section } from "../section";
import { Reveal } from "../reveal";
import { useContent } from "../../context/content";
import { useGithub } from "../../queries/feeds";

/**
 * Projects as a 2009 list, the way Groups or Notes were listed on a
 * profile: a small square picture, the name as a bold blue link, a line of
 * description, and a grey meta line. Hairlines between rows, no cards.
 */
export function Projects() {
  const { projects, profile } = useContent();
  const github = useGithub();
  const repos = github.data?.repos ?? [];

  const repoFor = (name?: string) =>
    name ? repos.find((r) => r.name.toLowerCase() === name.toLowerCase()) : undefined;

  return (
    <Section id="projects" slug="projects">
      <ul>
        {projects.map((project, i) => {
          const repo = repoFor(project.repo);
          const href =
            repo?.url ??
            (project.repo
              ? `https://github.com/${profile.githubUser}/${project.repo}`
              : `https://github.com/${profile.githubUser}`);

          return (
            <li key={project.name}>
              <Reveal delay={i * 0.04}>
                <div
                  className="flex gap-2.5 border-t py-2.5"
                  style={{ borderColor: "var(--edge)" }}
                >
                  <span
                    className="flex h-[50px] w-[50px] shrink-0 items-center justify-center text-[18px] font-bold"
                    style={{ background: "var(--ink-3)", color: "var(--mark-dim)", border: "1px solid var(--edge)" }}
                    aria-hidden
                  >
                    {project.name.charAt(0)}
                  </span>
                  <div className="min-w-0 text-[12px] leading-[1.5]">
                    <a href={href} target="_blank" rel="noreferrer" className="fb-link font-bold">
                      {project.name}
                    </a>
                    <p style={{ color: "var(--silver)" }}>{project.blurb}</p>
                    <p className="slug mt-0.5">
                      {project.stack.join(", ")}
                      {repo ? ` · ${repo.stars} stars` : ""}
                      {" · "}
                      <a href={href} target="_blank" rel="noreferrer" className="fb-link">
                        view on GitHub
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
