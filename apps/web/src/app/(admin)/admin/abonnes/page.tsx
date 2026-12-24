import type { Metadata } from "next";
import { listSubscribers } from "@/lib/distribution";
import { listInquiries } from "@/lib/inquiries/store";

export const metadata: Metadata = {
  title: "Admin · Abonnés",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function AdminSubscribersPage() {
  const subs = listSubscribers();
  const inquiries = listInquiries();
  return (
    <div className="mx-auto max-w-salle px-[4vw] py-14">
      <h1 className="font-display text-4xl text-ivory">Abonnés et messages</h1>
      <h2 className="mt-10 font-display text-2xl text-ivory">Newsletter</h2>
      <ul className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
        {subs.map((s) => (
          <li key={s.id} className="py-3 font-serif text-sm text-ivory/75">
            {s.email} · {s.status} · {s.source}
          </li>
        ))}
      </ul>
      <h2 className="mt-10 font-display text-2xl text-ivory">Messages Rejoindre</h2>
      <ul className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
        {inquiries.length === 0 ? (
          <li className="py-3 font-serif text-ivory/50">Aucun message.</li>
        ) : (
          inquiries.map((i) => (
            <li key={i.id} className="py-3 font-serif text-sm text-ivory/75">
              {i.kind} · {i.name} · {i.email}
              <span className="mt-1 block text-ivory/55">{i.message}</span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
