import { Chip } from "@/components/ui/Chip";
import { PageHeader } from "@/components/layout/PageHeader";
import { DemoSandbox } from "@/components/widgets/demo/DemoSandbox";

export const metadata = { title: "Demo sandbox" };

export default function DemoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sandbox"
        title="Explore Powerpath on illustrative data."
        intro="A working slice of the workspace, wired to a fictional interconnection portfolio. Filter, sort and inspect projects exactly as you would on live coverage — the data here is illustrative, but the analysis surface is the real one. Plug in your feed and the same screens light up."
        actions={<Chip tone="amber">Illustrative data</Chip>}
      />
      <section className="pp-section pt-12 sm:pt-16" aria-label="Interconnection portfolio sandbox">
        <div className="pp-container">
          <DemoSandbox />
        </div>
      </section>
    </>
  );
}
