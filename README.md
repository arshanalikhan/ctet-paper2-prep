<div align="center">

# CTET Paper II Prep

Study site for **CTET Paper II (classes VI–VIII)**, Social Studies stream<br>
English as Language I · Hindi as Language II · CTET December 2026

**[Open the site](https://arshanalikhan.github.io/ctet-paper2-prep/)**

</div>

## What's inside

| Page | What it gives you |
|---|---|
| **Exam-day checklist** | Reporting time, what to carry, barred items, OMR rules, a time plan for 150 minutes |
| **Exam pattern & marks** | The five parts and their question numbers, pass marks, how many qualified in Feb 2026 |
| **Official syllabus** | The CBSE Paper II syllabus with a checklist per section |
| **Past-paper analysis** | Unit-wise counts from Dec 2022 and both Feb 2026 papers, and the ideas that keep coming back |
| **Section pages** | CDP, History, Geography, Social & Political Life, SST pedagogy, English, Hindi: notes with recall cards, a Quick facts sheet with self-test mode, and practice questions |
| **Full mock (OMR)** | 150 original questions in booklet order, 150-minute clock, OMR bubble sheet, section-wise score and explanations |

Questions are original: past papers were used only to study the pattern. Progress is saved in your browser only.

## How it works

A static site with no build step, built on the same engine and design as the GATE CSE prep site. `index.html` renders the Markdown pages in `content/` in the browser (marked), with navigation from `site.json`. Questions live in `data/questions.js` and feed both the practice tabs and the mock in `mock/`.

```bash
# check the question bank
node tools/check_questions.js

# preview at http://localhost:8000
python -m http.server 8000
```

## Sources

Exam rules, dates and the syllabus come from the official [CTET website](https://ctet.nic.in/) (CBSE): the information bulletin, the December 2026 press release and public notices. Always confirm there. Not an official CBSE resource.

## Credits

Created by **Arshan Ali Khan**.
