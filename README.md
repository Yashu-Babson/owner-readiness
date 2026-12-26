# Continuum: Owner Readiness (prototype)

A private reflection for business owners: two short opening questions about the story so far, then five about what comes next, whether they carry on, step back, pass it on or haven't decided. It ends with a letter, connected guidance and a PDF to keep. It gives no score and no advice to sell. No sign-up is needed.

**Please use made-up answers only.** This is a prototype.

## Open it

**[yashu-babson.github.io/owner-readiness](https://yashu-babson.github.io/owner-readiness/)**

## Try these three owners

| | Hopes family will take over | Works alone, happy to carry on | Tired and unsure |
|---|---|---|---|
| Most proud of | Financial security, difficult years | Customers' trust, independence and freedom | The people and team |
| How it feels | Pulled in more than one direction | Content | Tired |
| 1. Next few years | Family | Keep running it | Step back, not sure yet |
| 2. A month away | It would struggle | It's just me | Mostly fine |
| 3. What others could find | Mostly in my head | Organized, only I know | Organized, others know |
| 4. What matters | What we've built, family | Customers, freedom | Employees, still working it out |
| 5. On your mind | Talking with my family | An emergency | My team, what I'd do next |

Then use **Change** beside any answer and see how the results respond.

## What each file does

| File | Purpose |
|---|---|
| `index.html` | The page that loads everything |
| `js/questions.js` | Wording of questions and answers, and the sentences linking them |
| `js/stories.js` | The letter, the picture, the weekly steps and the closing line for each situation |
| `js/guidance.js` | The connecting points, pathways and topic notes, and when each appears |
| `js/guidance-us.js` | Notes that apply only in the US |
| `js/engine.js` | Chooses guidance from the answers |
| `js/app.js` | The screens and buttons |
| `js/pdf.js` | Draws the PDF |
| `css/styles.css` | Colours, fonts, spacing |
| `vendor/`, `assets/` | PDF tool (jsPDF), Inter font, icon, and their licences |

**How it fits together:** answers → `engine.js` picks the matching story and guidance → one result → shown on screen and in the PDF.

## Change some wording

1. Open `js/stories.js` or `js/guidance.js` in a text editor (not Word).
2. Change only text between quotation marks. Leave every `id` alone.
3. Save, then refresh the browser.
4. If the page goes blank, undo your last change. The usual cause is a missing quotation mark or comma.

## Privacy

- Answers exist only in the open browser tab. Refreshing or closing clears them.
- There are no cookies, saved data, analytics or outside services.
- The email and conversation forms are simulated. Nothing is sent, and only `@example.com` addresses are accepted.
- A downloaded PDF is an ordinary file on the owner's device, and they decide who sees it.
