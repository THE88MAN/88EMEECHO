import { readJsonFile, writeJsonFile } from "@/lib/persist/file-store";

export type InquiryKind =
  | "partenaire"
  | "temoignage"
  | "piste"
  | "contact"
  | "soutien";

export type Inquiry = {
  id: string;
  kind: InquiryKind;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

const FILE = "inquiries.json";
const g = globalThis as unknown as { __echoInquiries?: Inquiry[] };

function load(): Inquiry[] {
  if (!g.__echoInquiries) {
    g.__echoInquiries = readJsonFile<Inquiry[]>(FILE, []);
  }
  return g.__echoInquiries;
}

export function listInquiries(): Inquiry[] {
  return load();
}

export async function addInquiry(
  input: Omit<Inquiry, "id" | "createdAt">,
): Promise<Inquiry> {
  const item: Inquiry = {
    ...input,
    id: `inq-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  load().unshift(item);
  await writeJsonFile(FILE, load());
  return item;
}
