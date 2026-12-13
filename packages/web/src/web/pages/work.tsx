import { PageShell } from "../components/page-shell";
import { Work as Experience } from "../components/sections/work";
import { Projects } from "../components/sections/projects";
import { Stack } from "../components/sections/stack";

/** Growth first: where I worked, what I operate, then what I built. */
export default function WorkPage() {
  return (
    <PageShell index="03" label="Work">
      <Experience />
      <Stack />
      <Projects />
    </PageShell>
  );
}
