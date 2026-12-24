import type { Metadata } from "next";
import { ArticleEditor } from "@/components/admin/ArticleEditor";

export const metadata: Metadata = {
  title: "Admin · Nouvel article",
  robots: { index: false, follow: false },
};

export default function NewArticlePage() {
  return (
    <div className="mx-auto max-w-salle px-[4vw] py-14">
      <h1 className="font-display text-4xl text-ivory">Nouvel article</h1>
      <ArticleEditor />
    </div>
  );
}
