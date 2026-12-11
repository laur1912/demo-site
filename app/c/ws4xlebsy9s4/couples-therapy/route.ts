import { connection } from "next/server";
import { couples } from "../_lib/drafts";
import { renderServicePreview } from "../_lib/preview";

export async function GET() {
  await connection();
  return renderServicePreview(couples);
}
