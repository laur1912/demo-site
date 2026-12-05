# Adding a Saltbox Journal post

1. Copy one of the post files in this folder (for example `exercise-brain-waves-memory.ts`) and rename it to the new slug.
2. Change the exported name and fill in the fields. `types.ts` lists every field and block type.
3. Import the new post in `index.ts` and put it first in the `posts` list.

Writing notes
- Phrase each section `title` as the question a reader would type or ask a voice assistant.
- Keep each `answer` to 40 to 60 words. It shows first and is what AI tools quote.
- Inline text supports `**bold**` and `[label](https://link)`.
- Cite every source in `sources`; the page lists them and adds them to the schema.
- Follow the copy rules: no em dashes, no "quietly", no "actually", no stacked lists of three, no "not X, it's Y".
