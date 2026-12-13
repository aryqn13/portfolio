import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { PageShell } from "../components/page-shell";
import { Section } from "../components/section";
import { pages } from "../config/content";

/**
 * 404, the way 2009 said it: the same profile sheet, no tab selected, a big
 * dot-printed "404" in the masthead's blue, and the old pink error box with
 * a bold first line. Two buttons out, then the tabs as plain links.
 */
export default function NotFound() {
  const [location] = useLocation();

  useEffect(() => {
    const before = document.title;
    document.title = "page not found · aryan's archive";
    return () => {
      document.title = before;
    };
  }, []);

  return (
    <PageShell label="404">
      <Section id="not-found" slug="error 404">
        <div className="px-0.5">
          <p
            aria-hidden
            className="wordmark select-none text-[96px] leading-none sm:text-[132px]"
            style={{
              color: "transparent",
              backgroundImage: "radial-gradient(circle, #3b5998 0 1.1px, transparent 1.4px)",
              backgroundSize: "4px 4px",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            404
          </p>

          <div
            className="mt-4 border px-3 py-2.5 text-[12px]"
            style={{ background: "#ffebe8", borderColor: "#dd3c10", color: "var(--silver)" }}
          >
            <p className="font-bold" style={{ color: "var(--white)" }}>
              page not found
            </p>
            <p className="mt-0.5">
              <span className="break-all font-mono text-[11px]">{location}</span> isn't here. the link may be old, or
              the address may be mistyped. it might also have swum off with the fish.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Link to="/" className="fb-btn">
              go to my profile
            </Link>
            <button type="button" className="fb-btn-quiet" onClick={() => window.history.back()}>
              go back
            </button>
          </div>

          <p className="slug mt-4">
            or try:{" "}
            {pages.slice(1).map((page, i) => (
              <span key={page.path}>
                {i ? " · " : ""}
                <Link to={page.path} className="fb-link">
                  {page.tab}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
