import type { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Nav } from "./nav";
import { Cover } from "./cover";
import { Company, Sidebar } from "./sidebar";
import { DuotoneDefs, Portrait } from "./portrait";
import { FooterSocials } from "./sections/previews";
import { pages } from "../config/content";
import { useContent } from "../context/content";

interface PageShellProps {
  /** Kept for the old call sites. The tabs now carry the wayfinding. */
  index?: string;
  label: string;
  /** Heading above the page's content. The wall has none. */
  title?: string;
  lead?: ReactNode;
  /** Show the Information box in the sidebar. The profile page has its own. */
  info?: boolean;
  /** Show the Networks box in the sidebar. The Friends tab lists them all. */
  networks?: boolean;
  children: ReactNode;
}

/** The row of tabs above the content, one per page. */
function Tabs() {
  const [location] = useLocation();

  return (
    <nav
      aria-label="Profile"
      className="-mx-3 overflow-x-auto px-3 md:mx-0 md:px-0"
    >
      <ul
        className="flex min-w-max items-end gap-1 border-b"
        style={{ borderColor: "var(--edge-hi)" }}
      >
        {pages.map((page) => (
          <li key={page.path}>
            <Link
              to={page.path}
              className="fb-tab"
              aria-current={page.path === location ? "page" : undefined}
            >
              {page.tab}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Every page is the same profile: the blue bar, a white sheet on worn paper,
 * the sidebar on the left, and on the right the name, the tabs and whatever
 * the current tab holds. On a phone the sidebar drops below the content, so
 * the first screen is the page you asked for, not the same portrait again.
 */
export function PageShell({ label, title, lead, info = true, networks = true, children }: PageShellProps) {
  const { profile, photos } = useContent();
  const position = pages.findIndex((p) => p.label === label);
  const next = pages[(position + 1) % pages.length] ?? pages[0];

  return (
    <div className="paper min-h-screen">
      <DuotoneDefs />
      <Nav />

      <div className="relative z-[1] mx-auto w-full max-w-[980px] pb-6 sm:px-3 sm:pt-3">
        <div
          className="border-x border-b sm:border"
          style={{ borderColor: "var(--edge-hi)", background: "var(--ink)" }}
        >
          <div className="px-3 pt-3 md:px-4 md:pt-4">
            <Cover />
          </div>

          <div className="grid gap-x-5 p-3 md:grid-cols-[200px_minmax(0,1fr)] md:p-4">
            <div className="order-last mt-6 md:order-none md:mt-0">
              <Sidebar info={info} networks={networks} />
            </div>

            <main className="min-w-0">
              <header className="flex items-center gap-3 pb-3">
                {photos[0] ? (
                  <span
                    className="shrink-0 border p-px md:hidden"
                    style={{ borderColor: "var(--edge-hi)" }}
                  >
                    <Portrait photo={photos[0]} extraZoom={1.3} className="h-12 w-12" />
                  </span>
                ) : null}
                <div className="min-w-0">
                  <h1
                    className="text-[18px] font-bold leading-tight"
                    style={{ color: "var(--white)" }}
                  >
                    {profile.name.toLowerCase()}
                  </h1>
                  <p className="text-[12px]" style={{ color: "var(--grey-hi)" }}>
                    growth engineer<span className="mx-1.5">·</span>
                    {profile.role} at <Company />
                    <span className="mx-1.5">·</span>
                    {profile.location}
                  </p>
                </div>
              </header>

              <Tabs />

              <div className="pt-4">
                {title ? (
                  <div
                    className="mb-2 border-b pb-3"
                    style={{ borderColor: "var(--edge)" }}
                  >
                    <h2
                      className="text-[14px] font-bold"
                      style={{ color: "var(--white)" }}
                    >
                      {title}
                    </h2>
                    {lead ? (
                      <p
                        className="mt-1 max-w-[70ch] text-[12px]"
                        style={{ color: "var(--grey-hi)" }}
                      >
                        {lead}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {children}

                <div
                  className="mt-8 border-t pt-3 text-right text-[11px]"
                  style={{ borderColor: "var(--edge)" }}
                >
                  <Link to={next.path} className="fb-link -my-2 inline-flex min-h-10 items-center py-2">
                    next tab: {next.tab} »
                  </Link>
                </div>
              </div>
            </main>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-3 py-4 text-[11px] sm:px-0">
          <span style={{ color: "var(--grey-hi)" }}>
            {profile.name.toLowerCase()} © {new Date().getFullYear()} · Bengaluru
          </span>
          <FooterSocials />
          <a href={`mailto:${profile.email}`} className="fb-link -my-2 inline-flex min-h-10 items-center py-2">
            {profile.email}
          </a>
        </footer>
      </div>
    </div>
  );
}
