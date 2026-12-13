import { Mail as MailIcon } from "lucide-react";
import { useContent } from "../../context/content";
import { resolveIcon } from "../../config/social-icons";

/** Small icon row of every social. Sits in both footers. */
export function FooterSocials() {
  const { socials, profile } = useContent();

  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
      {socials.map((social) => {
        const Icon = resolveIcon(social.icon);
        return (
          <a
            key={social.id}
            href={social.url}
            target={social.url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={social.label}
            title={`${social.label}, ${social.handle}`}
            className="-m-2.5 inline-flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:!text-[var(--mark)]"
            style={{ color: "var(--grey)" }}
          >
            <Icon size={14} />
          </a>
        );
      })}
      {socials.some((s) => s.url.startsWith("mailto:")) ? null : (
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          title={profile.email}
          className="-m-2.5 inline-flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:!text-[var(--mark)]"
          style={{ color: "var(--grey)" }}
        >
          <MailIcon size={14} />
        </a>
      )}
    </div>
  );
}
