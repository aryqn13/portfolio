import { PageShell } from "../components/page-shell";
import { Socials } from "../components/sections/socials";
import { Composer, VisitorPosts } from "../components/wall";
import { useContent } from "../context/content";

/** Network: every account, then the wall, exactly as a 2009 wall worked. */
export default function ElsewherePage() {
  const { profile } = useContent();

  return (
    <PageShell index="06" label="Elsewhere" networks={false}>
      <Socials />

      <section id="guestbook" className="scroll-mt-16 py-4">
        <h2 className="fb-box-head text-[12px]">wall</h2>
        <div className="pt-2.5">
          <Composer />
        </div>
        <ul className="mt-3">
          <VisitorPosts limit={50} empty={`no posts yet. be the first to write on ${profile.name.toLowerCase()}'s wall.`} />
        </ul>
      </section>
    </PageShell>
  );
}
