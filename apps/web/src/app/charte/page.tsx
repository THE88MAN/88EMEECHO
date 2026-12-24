import type { Metadata } from "next";
import { readFileSync } from "fs";
import { join } from "path";
import { PageMasthead } from "@/components/journal/PageMasthead";

export const metadata: Metadata = { title: "Charte éditoriale" };

export default function ChartePage() {
  const text = readFileSync(
    join(process.cwd(), "src/lib/editorial/editorial-charter.md"),
    "utf8",
  );

  return (
    <div className="paper text-ink">
      <PageMasthead kicker="Document fondateur" title="Charte éditoriale" />
      <div className="mx-auto max-w-3xl whitespace-pre-wrap px-[4vw] py-12 font-serif text-sm leading-relaxed text-ink/80">
        {text}
      </div>
    </div>
  );
}
