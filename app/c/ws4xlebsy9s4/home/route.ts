import { homeHtml } from "../_lib/home-html";
import { finishHome, htmlResponse } from "../_lib/preview";

export function GET() {
  return htmlResponse(finishHome(homeHtml));
}
