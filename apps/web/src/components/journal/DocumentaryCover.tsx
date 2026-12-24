import Image from "next/image";
import type { Documentary } from "@/lib/cms/documentaries";
import { publicCopy } from "@/lib/public-copy";

export function DocumentaryCover({
  doc,
  priority = false,
  tone = "paper",
}: {
  doc: Pick<
    Documentary,
    "title" | "coverSrc" | "coverCredit" | "coverSourceUrl"
  >;
  priority?: boolean;
  tone?: "paper" | "dark";
}) {
  const caption = tone === "dark" ? "text-ivory/70" : "text-ink/60";

  if (!doc.coverSrc) {
    return (
      <div
        className={`mb-4 flex aspect-video items-center justify-center border px-4 ${
          tone === "dark"
            ? "border-ivory/20 bg-ink-soft"
            : "border-ink/15 bg-[#f7f0e2]"
        }`}
      >
        <p className={`text-center font-serif text-sm ${caption}`}>
          Aucune affiche officielle récupérable.
        </p>
      </div>
    );
  }

  return (
    <figure className="mb-4">
      <div className="relative aspect-video overflow-hidden border border-ink/10 bg-ink">
        <Image
          src={doc.coverSrc}
          alt={`Miniature officielle : ${publicCopy(doc.title)}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 720px"
          priority={priority}
        />
      </div>
      <figcaption className={`mt-2 font-serif text-xs ${caption}`}>
        {doc.coverCredit ?? "Miniature officielle"}
        {doc.coverSourceUrl ? ` · ${doc.coverSourceUrl}` : ""}
      </figcaption>
    </figure>
  );
}
