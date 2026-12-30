import { connection } from "next/server";
import { couples } from "../_lib/drafts";
import { renderServicePreview } from "../_lib/preview";

export async function GET() {
  await connection();
  const res = await renderServicePreview(couples);
  if (res.status !== 200) return res;
  // Client request (Dec 30): the FAQ tab label reads "FAQs", without the apostrophe.
  const html = (await res.text()).replace(/FAQ(?:'|’|&#x27;|&#39;|&apos;)s/g, "FAQs");
  return new Response(html, { status: res.status, headers: res.headers });
}
