# Ayushi Gupta: portfolio

Run it:  `npm install`  then  `npm run dev`  (open the link it prints).
Build for hosting:  `npm run build`  (the `dist` folder is the finished site).

## Where to edit what

| I want to change...                          | File            | Look for                                   |
|----------------------------------------------|-----------------|--------------------------------------------|
| Name, hero title, quote, door text, About    | `index.html`    | the comment banner above each section      |
| Email, GitHub, LinkedIn, Resume links        | `index.html`    | the CONTACT block at the bottom            |
| Door counters (7.56, 2, 5, 50)               | `index.html`    | `data-target="..."` on the `stat-number` spans           |
| Work films, titles, one-line captions        | `more.js`       | `const W =`                                |
| Project names, stories, tech, GitHub links   | `more.js`       | `const P =`                                |
| Skill balls (names and colour group)         | `more.js`       | `const S =`                                |
| Journey milestones                           | `more.js`       | `const J =`                                |
| Big numbers and certificates                 | `more.js`       | `const N =` and `const C =`                |
| Colours, fonts, sizes                        | `style.css`     | `:root` at the top                         |
| Spacing and look of the later sections       | `more.css`      | the comment banner for each section        |
| How long each section stays pinned           | `more.js`       | `pin('work', 1.6, ...)`: the number = screens of scrolling |
| Door animation timing                        | `main.js`       | `const tl = gsap.timeline` (end: '+=300%') |

## Files
- `index.html`: the page structure (hero, door/about, contact). The other sections are built by `more.js`.
- `main.js`: smooth scrolling, the hero video ring, the door animation, menu links, copy-email, clock.
- `more.js`: Work, Core projects, Skills (physics balls), Journey, Recognition.
- `style.css` and `more.css`: all styling. Phone rules are near the bottom of each file.
- `public/`: portrait (`me.webp`), compressed films (`m/1.mp4`, `m/1s.mp4`...), and `resume.pdf` (phone number removed).

## Rules to keep
- Never put a phone number or address on the site or in `public/resume.pdf`.
- After editing, check the page in the browser and open the Console (F12) for red errors.

## Names used in the HTML and CSS
- `label`: small uppercase mono text. `counter`: the "01 / 03" numbers. `stat-number`: the counting numbers in the door section.
- `pinned-stage` / `pinned-content`: the full-screen frame each pinned section sits in.
- `story-beat`, `mock-step`: the three steps of each project (problem, built, result) and the matching mock-up screens.
- `skill-pit`, `ball black|blue|white`: the skills physics area and its balls.
- `milestones`, `dial`: the Journey section. `featured`, `recognition-columns`: the Recognition section.
