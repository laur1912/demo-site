import { BASE, htmlResponse } from "./_lib/preview";

const pages = [
  { href: "/p/willow-and-stone-counseling-o5l9hc/w-and-s-home-page-demo/home.html", title: "Home", note: "Published on live site 12/30." },
  { href: `${BASE}/emdr-therapy`, title: "EMDR Therapy", note: "Draft copy, not live yet." },
  { href: `${BASE}/couples-therapy`, title: "Couples Therapy", note: "Draft copy, not live yet." },
  { href: `${BASE}/infidelity-heartbreak-recovery`, title: "Infidelity & Heartbreak Recovery", note: "Draft copy, not live yet." },
  { href: `${BASE}/anxiety-therapy`, title: "Anxiety Therapy", note: "Draft copy, not live yet." },
];

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Willow &amp; Stone: pages for review</title>
<style>
body{margin:0;background:#F7F3EA;color:#1F3A5F;font:16px/1.55 Inter,system-ui,sans-serif}
main{max-width:640px;margin:0 auto;padding:64px 24px}
h1{font:600 30px/1.2 Lora,Georgia,serif;margin:0 0 8px}
p.lead{margin:0 0 32px;color:#3d5573}
a.card{display:block;background:#fff;border:1px solid #D9E2EC;border-left:4px solid #3F7D5C;border-radius:10px;padding:18px 20px;margin:0 0 14px;color:inherit;text-decoration:none}
a.card:hover{border-color:#1F3A5F}
a.card strong{display:block;font-size:18px}
a.card span{color:#5a6f88;font-size:14px}
footer{margin-top:40px;font-size:13px;color:#6b7f95}
</style></head><body><main>
<h1>Willow &amp; Stone Counseling</h1>
<p class="lead">These are the pages ready for your review. Each one uses the site's real design, so it looks the way it will once published.</p>
${pages.map((p) => `<a class="card" href="${p.href}"><strong>${p.title}</strong><span>${p.note}</span></a>`).join("\n")}
<footer>Prepared by LMR Digital. Private preview, not indexed by search engines.</footer>
</main></body></html>`;

export function GET() {
  return htmlResponse(html);
}
