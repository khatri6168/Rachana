import { completedWorks } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Every completed work from the official company profile, as a scannable table. */
export default function TrackRecord() {
  return (
    <section className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Complete Track Record"
          title="Every Major Work, On the Record"
          description="The full list of major bridges, ROBs and flyovers from our official company profile — clients, completion years and contract values."
        />

        <Reveal delay={150}>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-paper text-xs font-bold uppercase tracking-wider text-ink">
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Project</th>
                  <th className="px-5 py-4">Employer</th>
                  <th className="px-5 py-4">Completed</th>
                  <th className="px-5 py-4 text-right">Value</th>
                </tr>
              </thead>
              <tbody>
                {completedWorks.map((work, i) => (
                  <tr key={work.name} className="border-b border-line/60 transition-colors last:border-0 hover:bg-paper/60">
                    <td className="px-5 py-3.5 font-semibold text-slate-400">{String(i + 1).padStart(2, "0")}</td>
                    <td className="px-5 py-3.5 font-semibold text-ink">{work.name}</td>
                    <td className="px-5 py-3.5 text-slate-600">{work.employer}</td>
                    <td className="px-5 py-3.5 text-slate-600">{work.year}</td>
                    <td className="px-5 py-3.5 text-right font-bold text-accent-dark">{work.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
