import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { pages } from "../config/content";
import { useContent } from "../context/content";

/**
 * The blue bar. Wordmark on the left, the pages as small bold white links,
 * and on the right the two things a visitor actually wants: the CV and a way
 * to write. Below md the links fold into a plain dropdown under the bar.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const { profile, resumes } = useContent();
  const cv = resumes[0];

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fb-bar sticky top-0 z-50">
      <div className="mx-auto flex h-10 w-full max-w-[980px] items-center px-3 sm:px-4">
        <Link
          to="/"
          className="wordmark mr-4 inline-flex min-h-10 items-center text-[22px] text-[#ffffff]"
          aria-label={`${profile.name}, home`}
        >
          {profile.name.toLowerCase()}
        </Link>

        <nav className="hidden items-center md:flex" aria-label="Pages">
          {pages.map((page) => (
            <Link
              key={page.path}
              to={page.path}
              className="fb-bar-link"
              aria-current={page.path === location ? "page" : undefined}
            >
              {page.tab}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center md:flex">
          {cv ? (
            <a href={cv.href} target="_blank" rel="noreferrer" className="fb-bar-link">
              resume
            </a>
          ) : null}
          <a href={`mailto:${profile.email}`} className="fb-bar-link">
            message
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 ml-auto inline-flex h-10 w-10 items-center justify-center text-[#ffffff] md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <nav
          className="border-t md:hidden"
          style={{ borderColor: "var(--bar-edge)", background: "var(--bar-bottom)" }}
          aria-label="Pages"
        >
          <ul className="mx-auto max-w-[980px] py-1">
            {pages.map((page) => (
              <li key={page.path}>
                <Link
                  to={page.path}
                  className="fb-bar-link w-full px-4 text-[13px]"
                  aria-current={page.path === location ? "page" : undefined}
                >
                  {page.tab}
                </Link>
              </li>
            ))}
            {cv ? (
              <li>
                <a
                  href={cv.href}
                  target="_blank"
                  rel="noreferrer"
                  className="fb-bar-link w-full px-4 text-[13px]"
                >
                  resume
                </a>
              </li>
            ) : null}
            <li>
              <a href={`mailto:${profile.email}`} className="fb-bar-link w-full px-4 text-[13px]">
                message
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
