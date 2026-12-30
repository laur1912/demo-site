# LMR prompt library site

This branch is its own small website: https://prompts.clients.marketinglmr.com

It shares no files with `main`. Never merge it into `main`, and do not delete it: the address is tied to this branch in the Vercel project `demo-site`.

This branch is the source for every page. Edit the page here and push; pushing updates the site. Each page stores its prompt once or twice (a JavaScript string, a `<pre>` or a `text/plain` script), so change every copy. The old `build.py` source is out of date and a full build would delete newer pages.

Prompts publish client pages to `https://<client>-<deliverable>.clients.marketinglmr.com`, never to a Claude artifact, and run straight through without stopping to ask questions.

Anyone with the link can open it, so no client names, private links or internal numbers belong here.
