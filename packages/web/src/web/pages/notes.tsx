import { PageShell } from "../components/page-shell";
import { Notes } from "../components/sections/notes";
import { Likes } from "../components/sections/likes";

/** Notes & Likes: the blogs, embedded, then films and music. */
export default function NotesPage() {
  return (
    <PageShell index="04" label="Notes">
      <Notes />
      <Likes />
    </PageShell>
  );
}
