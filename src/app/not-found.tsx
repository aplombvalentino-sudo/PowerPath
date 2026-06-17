import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <section className="pp-container flex min-h-[80vh] items-center justify-center pt-24">
      <Panel ticks className="w-full max-w-xl p-10 text-center sm:p-14">
        <div className="flex flex-col items-center gap-5">
          <Eyebrow>Signal lost</Eyebrow>
          <p className="font-mono text-6xl font-semibold tracking-tightest text-ink tnum">
            404
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            This node isn&rsquo;t on the grid.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-ink-dim">
            The page you were looking for can&rsquo;t be reached. Head back to the
            control room and pick up the trail from there.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button href="/" icon="arrow">
              Back to home
            </Button>
            <Button href="/demo" variant="ghost">
              Open the demo sandbox
            </Button>
          </div>
        </div>
      </Panel>
    </section>
  );
}
