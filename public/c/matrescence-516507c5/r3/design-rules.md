# Design rules: Matrescence Therapy
Status: DRAFT, no version chosen yet
Model page: to be added when a version is chosen
Folder and branch: public/c/matrescence-516507c5/r3/ on ns-dec15-matrescence-revisions

## 1. Who we are talking to
A mom of about 46 in the Chicago suburbs with a teen and a middle schooler. She has been low for months, her periods have changed, and she cannot tell whether this is hormones or depression. She thinks the practice only sees new moms. She needs to see that therapists here focus on perimenopause, that her plan may be accepted, and that sessions are from home.

## 2. Fonts
| Role | Font | Desktop | Phone | Source |
| --- | --- | --- | --- | --- |
| Headings | Lora 600 | H1 up to 60px, H2 up to 44px, H3 22px | H1 35px, H2 28px, H3 22px | Live website |
| Reading text | Cabin 400 to 700 | 17.5px, line height 1.58 | 17px | Live website |
| Buttons, labels | DM Sans 600 and 700 | 14.5px to 17px | same | Current landing pages |

## 3. Colors
| Role | Hex | Source | Sentence for the client |
| --- | --- | --- | --- |
| Lead ground for mid-life | #45503B olive | Live website | Your olive, now leading a page of its own. |
| Text, top bar, darkest sections | #2E3526 deep olive | Shade of olive, option 3 | A deeper step of your olive that is easy to read. |
| Main background | #FFF4ED cream | Live website | The cream you already use. |
| Alternate sections, tags | #EADCC6 sand | New, option 3 | A warm neutral that lets the photos breathe. |
| Moon, selected taps, progress | #D4A23E gold | New, option 3 | Moonlight, marking what she has touched. |
| Buttons on olive, warm sections | #F7C896 apricot | New, option 3 | Lamplight, for the friendlier moments. |
| Main buttons and links | #904B91 plum | Live website | Your plum, saved for the next step. |
| Hover, insurance plans | #A6C8B0 sage | Live website | The sage your buttons use today. |
| Phase path only | #F7838D pink | Live website | Your pink, strongest on the earlier phases. |

Text and background pairs that pass (4.5 or higher): deep olive on cream 11.7, on sand 9.4, on apricot 8.3, on sage 7.0, on gold 5.5, on pink 5.2. Cream on olive 7.9, cream on deep olive 11.7. White on plum 5.8, plum on cream 5.4.
Do not use: gold text on cream, pink text on cream, small plum text on sand, a plum button on olive.

Lead color for the other pages: empty nesters cream with apricot, sandwich generation gold with deep olive, parenting after divorce sage with pink.

## 4. Spacing and shape
Page width 1160px. Section spacing 56px to 96px. Large corners 28px, small corners 18px, buttons and chips fully round. Photos use an arch or 28px corners. One soft shadow on hover. Breakpoints 1000px, 820px, 700px and 420px.

## 5. Components
All in assets/lp.css and assets/lp.js.
| Name | What it is for | How it behaves | Class or id |
| --- | --- | --- | --- |
| Button | The one action | Turns sage on hover and the arrow slides. Apricot on olive, white on hover. | .btn |
| Chip | Anything tappable | Sage on hover, olive when chosen. Gold when chosen on olive. | .chip |
| Request form | Two steps, four steps or one | Progress bar, plain error messages, goes to the thank-you page | form.form |
| Notes | What she tapped | Shows in every form, each line can be removed | .notes |
| Therapist card | Photo, focus tags, plans | Lifts on hover, gold ring on the photo | .card.t |
| Plan check | In network or not | Answers in place and adds the plan to her notes | .plan |
| Accordion | Reasons and questions | Sage tint and small indent on hover | details |
| Phone bar | Call and start, phones only (landing pages only) | Hides while a form is on screen | .mbar |

## 6. Motif and signature piece
The moon phases from the logo. Mid-life is the half moon: still whole, even when half is dark. Never write about waning or fading.
Signature pieces: a 28-day moon calendar (A), two picks that finish a sentence (B), a therapist match (C).

## 7. Voice
Warm and comforting, with no need to impress. Short sentences that name the hard thing and then say what happens next.
Sample lines: "You are still showing up for everyone, and you feel less like yourself every month." "A sentence or two is plenty." "The rest of you is still here."
Say: self-pay options, mid-life, by video from home, our intake coordinator.
Avoid: journey, season of life, hold space, broken, just hormonal, reclaim, private pay, names of drugs or hormone treatments, em dashes.
Banned terms: none on file.

## 8. Photos and images
Women in their forties and older, relaxed and looking up or at someone. No babies on mid-life pages. Photos are hosted in assets/img as webp.
Missing: larger originals of the four therapist portraits. The copies here are 144px wide.

## 9. Page order
To be completed when a version is chosen. Shared order: top bar, hero, signature piece with the form, what it can feel like, how therapy helps, therapists, reasons with insurance plans, plan check, steps, testimonial, where and when, worries, questions, closing form, footer.

## 10. Keep on every page
Phone 224-999-0591 in the top bar, beside each form and in the closing section. No site menu (landing pages only). 988 beside each form and in the footer. A line saying any self-check is not a diagnosis. Testimonials word for word. Video only, with no hint of an office. No questions about payment in the form.

## 11. Tried and rejected
Nothing yet for this round.

## 12. CSS variables
```css
:root{
--olive:#45503B;--deep:#2E3526;--sage:#A6C8B0;--plum:#904B91;--plum-dk:#743A75;--pink:#F7838D;
--cream:#FFF4ED;--sand:#EADCC6;--apricot:#F7C896;--gold:#D4A23E;--white:#fff;--soft:#565F4A;--line:#DDCDB5;
--head:Lora,Georgia,serif;--body:Cabin,system-ui,sans-serif;--label:"DM Sans",Cabin,sans-serif;
--page:1160px;--pad:clamp(56px,7vw,96px);--r-lg:28px;--r:18px;--pill:99px;--shadow:0 18px 40px -22px rgba(46,53,38,.5);--ease:.25s cubic-bezier(.2,.7,.2,1)}
```
