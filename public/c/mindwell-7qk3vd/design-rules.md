# Design rules: MindWell NYC
Status: DRAFT, no version chosen yet
Model page: https://mindwell-landing-pages.clients.marketinglmr.com/c/mindwell-7qk3vd/index.html (hub with both versions)
Folder and branch: public/c/mindwell-7qk3vd/ on claude/project-thread-c6nag0

Built from the finished code on Dec 31, 2026. This covers what both versions share, and says so where a piece belongs to one version.

## 1. Who we are talking to

A New Yorker who wants a very good therapist and is nervous about being judged. They read bios closely. They want to know that the person is well trained, and that they can say the messy part out loud.

They leave if the page sounds stiff, hides the fee, or makes them explain themselves before they know who is listening.

## 2. Fonts

One family, self-hosted: `assets/josefin.woff2` (variable, weights 100 to 700).

| Role | Font | Weights and sizes, desktop and phone | Source |
|---|---|---|---|
| H1 | Josefin Sans | 300. Fluid, 2.55rem on a phone to 4.5rem on desktop (4.1rem on version A). Line height 1.1, letter spacing -.022em | live site |
| H2 | Josefin Sans | 300. 2.05rem to 3.3rem. Line height 1.1, letter spacing -.016em | live site |
| H3 | Josefin Sans | 400. 1.5rem, line height 1.22 | live site |
| Lead paragraph | Josefin Sans | 400. 1.34rem, line height 1.5, up to 36em wide | live site |
| Body | Josefin Sans | 400. 1.22rem desktop, 1.16rem phone, line height 1.58 | live site |
| Buttons | Josefin Sans | 500, uppercase, .98rem, letter spacing 1px | live site |
| Labels and names | Josefin Sans | 500 | live site |

Josefin Sans has small lowercase letters and sits high on the line. Keep body text at 1.16rem or larger, and give buttons and chips slightly more padding on top than below.

## 3. Colors

| Role | Hex | Source | Sentence for the client |
|---|---|---|---|
| Sky | #86C4F4 | logo | The blue in your logo. It draws the arches and lifts the dark sections. |
| Harbor blue | #1F5883 | live site | Your website blue, used for buttons and links. |
| Deep blue | #143D5C | shade of #1F5883 | A darker shade of your website blue, for headlines and the sections about training. |
| Deepest blue | #0F2F48 | shade of #1F5883 | The footer, and panels inside deep blue sections. |
| Line blue | #66ABE0 | live site | Thin rules, arrows and progress lines. |
| Mist | #E4F1FC | shade of #86C4F4 | A pale tint of your logo blue, for calmer sections. |
| Logo grey | #5A5A5A | logo | Frames the second portrait on version B. |
| Peach | #F9BE93 | live site | A small warm accent that marks what someone picked. |
| Cream | #FFFAF5 | live site | The warm off-white behind most sections. |
| Sand | #F7EFE6 | shade of #FFFAF5 | A deeper cream, for the warmer sections. |
| Slate | #607A7E | new, sampled from the portrait backdrops | Matches your photo backdrop, so portraits sit in their arches without an edge. |
| Text | #222222 | live site | Body text. |
| Soft text | #4A5560 | new | Lead paragraphs, roles and captions. |
| Rule | #D5DEE6 | new | Borders on white and cream. |
| Error | #A8321F | new | Form errors only. |

Text and background pairs that pass:

| Text | Background | Contrast |
|---|---|---|
| Text #222222 | cream #FFFAF5 | 15.3 to 1 |
| Deep blue #143D5C | cream #FFFAF5 | 10.9 to 1 |
| Harbor blue #1F5883 | cream #FFFAF5 | 7.3 to 1 |
| Harbor blue #1F5883 | mist #E4F1FC | 6.6 to 1 |
| Soft text #4A5560 | mist #E4F1FC | 6.6 to 1 |
| Soft text #4A5560 | sand #F7EFE6 | 6.7 to 1 |
| White #FFFFFF | harbor blue #1F5883 | 7.5 to 1 |
| White #FFFFFF | deep blue #143D5C | 11.3 to 1 |
| Sky #86C4F4 | deep blue #143D5C | 6.1 to 1 |
| Deepest blue #0F2F48 | sky #86C4F4 | 7.4 to 1 |
| Error #A8321F | white #FFFFFF | 6.7 to 1 |

Never set text in sky, line blue or peach on a light background. White text on sky fails too, so use #0F2F48 there.

## 4. Spacing and shape

- Page width: 1200px, with 24px side margins on desktop and 20px on a phone.
- Section spacing: 72px to 128px above and below, fluid.
- Corners: 22px on cards and forms, 12px on fields, 50px pill on buttons, 40px on chips.
- Portraits: a full arch (round top) or a cup (round bottom).
- Borders: 1px #D5DEE6. Buttons and chips carry a 1.5px to 2px outline.
- Shadows: none. Depth comes from color blocks.
- Phone breakpoint: 860px. The clinician grid also steps down at 1000px.
- Tap targets: buttons 54px tall, chips 46px.

## 5. Components

| Name | What it is for | How it behaves | File and class |
|---|---|---|---|
| Top bar | Logo, phone number, one button. No menu (landing pages only) | Stays at the top. On a phone the button hides and the number stays | base.css `.top` |
| Button | The main action | Fills darker on hover. Sky on dark sections | base.css `.btn` |
| Outline button | Calling, or going back | Fills on hover | base.css `.btn.line` |
| Chip | One-tap answers and filters | Pale fill on hover, solid when picked | base.css `.chip` |
| Arch and cup | Every portrait | Photo grows slightly on hover | base.css `.arch`, `.cup` |
| Question row | Common questions and reasons to choose the practice | Native details element. Slides right a little on hover | base.css `details` |
| Form card | White card with the picked answers shown at the top | Names the field that needs fixing, then opens the thank-you page | base.css `.form`, `.picked` |
| Phone bar | Call and start, on a phone (landing pages only) | Sits at the bottom and leaves when a form is on screen | base.css `.sticky` |
| Clinician wall | Version A. Filter nineteen clinicians and open a face | Sky ring on hover, blue ring when open | a.css `.wall`, `.grid`, `.pb` |
| Credential tabs | Version A. Explains the letters after a name | Arrow keys move between tabs | a.css `.letters`, `.panel` |
| Stepped form | Version A. Place, note, contact details | Progress bar and a Back button | a.css `.start`, base.css `.bar` |
| Fill-in message | Version B. Four blanks write the first message | Blanks turn peach once answered | b.css `.say`, `.sheet` |
| Match list | Version B. Clinicians whose bios fit the last blank | Updates and is read out by screen readers | b.css `.mm` |
| m and w line | Version B. The first few weeks in four stops | The line fills as each stop is tapped | b.css `.path`, `.stops` |
| Training ledger | Version B. Where clinicians teach and trained | Row slides right on hover | b.css `.roll` |

## 6. Motif and signature piece

The m in the logo is an arch. The w is the same arch turned over. Portraits alternate between the two shapes, and version B stretches them into one continuous line.

Use the shapes on people and on that line. Keep them off buttons, cards and backgrounds, so they stay tied to the logo.

- Version A, the wall: visitors tap a concern, the wall narrows to clinicians who work with it, and the name they ask about goes into the form.
- Version B, the first message: visitors fill in four blanks, see clinicians who describe their work that way, and the finished message goes into the form.

Every other page needs its own signature piece built from the same shapes.

## 7. Voice

Expert and at ease. Short sentences, a little humor, no jargon left unexplained. The training is stated as plain fact, and the warmth comes from specific details.

Sample lines:

- "Online therapy in New York for the unedited version of you"
- "You don't have to know what to call it."
- "We have laundry too."
- "Very good therapists. No performance required."
- "Tell us what fell flat last time."

Say this: self-pay options, free 15-minute call, the clinician's name, what a credential took to earn.

Avoid this: em dashes, "not this but that" reversals, lists of three as a habit, stock phrases about compassionate care, promises about results, headings that only name a topic.

Banned terms: private pay, quietly, actually.

## 8. Photos and images

- Use the practice's own portraits, cropped to head and shoulders, in an arch or a cup on slate.
- Keep the founders' rooftop photo. It places the practice in New York.
- Portraits are webp, 480 by 614. The two large ones are 680 by 1040 and 640 by 980.
- No stock photos and no illustrations of faces.
- Nothing is missing for these pages. A photo of the 14th Street office would help the location section.

## 9. Page order

Version A: hero, quick answers, clinician wall, stepped form, what it can feel like, credentials explained, easy to talk to, Nicolette and Dr. Slavin, methods, why clients choose MindWell, what happens next, client reviews, where, worries, questions, closing form.

Version B: hero, quick answers, first message with form, things people apologize for, what it can feel like, Nicolette or Dr. Slavin, training ledger, the first few weeks, why clients choose MindWell, client reviews, methods, where, questions, closing form.

## 10. Keep on every page

- One H1, with the main keyword in the H1 and the page title.
- Phone number in the top bar, beside every form and in the closing section.
- A call button and a form within reach on every screen, with equal weight.
- One goal per page: a free 15-minute call (landing pages only).
- 988 Suicide & Crisis Lifeline in the footer.
- Fees and insurance answered in "Why clients choose MindWell", and never at the top of a form.
- Each training claim matches a clinician's published bio.
- A visible focus ring, keyboard control, reduced motion respected, and all content readable with scripts off.
- Fonts and photos served from the page's own folder.

## 11. Tried and rejected

- Portraits pushed low in version A's hero: left an empty block above them.
- Full-width blanks in version B's message: they broke the sentence apart, so each blank now fits its answer.
- An empty match list before the first tap: looked broken, so three clinicians show from the start.
- The website's teal (#5AC6A7) and navy (#172B5F), considered and left out: the logo blue and one deep shade already carry the pages.

## 12. CSS variables

```css
:root{
  --sky:#86C4F4;
  --sky-2:#66ABE0;
  --mist:#E4F1FC;
  --blue:#1F5883;
  --deep:#143D5C;
  --deepest:#0F2F48;   /* written as a hex in the current files */
  --grey:#5A5A5A;
  --ink:#222222;
  --soft:#4A5560;
  --cream:#FFFAF5;
  --sand:#F7EFE6;
  --peach:#F9BE93;
  --slate:#607A7E;
  --white:#FFFFFF;
  --line:#D5DEE6;
  --error:#A8321F;     /* written as a hex in the current files */
  --font:"Josefin Sans","Century Gothic","Avenir Next",sans-serif;
  --wrap:1200px;
  --r:22px;
  --gap:clamp(72px,9vw,128px);
}
```
