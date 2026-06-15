import { VesperDemo } from "@/components/VesperDemo";
import { VesperStage } from "@/components/VesperStage";

export default function Page() {
  return (
    <main className="vesper-page">
      <section className="vesper-shell">
        <div className="vesper-hero">
          <h1>Vesper Engine</h1>
          <p>A modern Ren'Py-style visual novel engine built for speed, safety, CSS-driven UI, and plugin-first extension.</p>
        </div>
        <VesperStage />
        <VesperDemo />
      </section>
    </main>
  );
}
