import { connection } from "next/server";
import { emdr } from "../_lib/drafts";
import { renderServicePreview } from "../_lib/preview";

export async function GET() {
  await connection();
  return renderServicePreview(emdr);
}
