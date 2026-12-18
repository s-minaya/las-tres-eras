# Las Tres Eras

[Versión en español](README.md)

A bakery-café with its own bakehouse that doesn't exist, with everything a real one would have: its website, its team and its paperwork. I built it for the last day of an artificial intelligence workshop for local shops and entrepreneurs.

**[s-minaya.github.io/las-tres-eras](https://s-minaya.github.io/las-tres-eras/)** (in Spanish)

![The Las Tres Eras home page](img/readme/portada.webp)

## The problem

In December 2026 I ran a free, hands-on artificial intelligence workshop at Punto Vuela Cúllar Vega (Granada, Spain), spread over three days. The attendees were entrepreneurs, shop owners, associations and clubs, almost all of them with very little confidence using technology.

Day three was about Gemini Notebook (formerly NotebookLM): uploading your own documents and working with them. Learning it takes documents, and that was the hard part:

- Not everyone was sure what paperwork a business has, or which of it the tool could use.
- Their own documents could contain private data, which shouldn't end up in an AI or on the projector.
- At this level, an abstract demo doesn't work: they need to see a concrete case that looks like their own day-to-day.

## The solution

A made-up but complete business, to teach with on the projector while everyone repeated each step with their own documents.

**Las Tres Eras** has what a real bakery would have:

- **Its own documents:** the menu with allergens, the terms for cake orders, the rules for the Christmas workshops, the employee handbook, the food hygiene plan, the recipe book and the stockroom inventory (a spreadsheet made with Gemini).
- **Real documents**, linked from their source: the coffee machine manual, a business insurance policy, the safety data sheets for three cleaning products and Granada's Low Emission Zone page. This showed that the tool works just as well with long documents nobody has read, like an insurance policy.
- **A team** with names and faces, so the story had someone for things to happen to.

## How the day was designed

The thread was **David**, the extra waiter hired for Christmas. Like any new employee, he hasn't read the company's paperwork, and on his first day the problems pile up. The idea was for attendees to come up to the projector and step into his shoes: you don't need to have read anything to find the answer in a moment.

| Part | The bakery's problem | What you learn |
|---|---|---|
| 0 · The notebook | Gathering the business's paperwork | Create the notebook, upload documents and tell it how to answer |
| 1 · Ask | The coffee machine needs descaling; a cheesecake for Saturday, can we make it?; what will the health inspector ask for?; what needs ordering for the stockroom? | Ask your documents and check where each answer comes from |
| 2 · Learn | The new hire starts on Saturday | A podcast for the bus, flashcards on hygiene and allergens |
| 3 · See it at a glance | The power went out and the cold room was off: does the insurance cover it? Can the 2005 van still get into the city to deliver? | Mind maps of long documents |
| 4 · Explain it to others | A workshop with children, cleaning products that must never be mixed, families asking the same questions | A comic, a poster for the kitchen and an infographic |

After each part, attendees did the same with their own documents. Anyone who hadn't brought any had backup ones: a gastrobar menu, a job offer, a padel tournament, recipes, the Spanish Constitution…

The whole workshop kept coming back to the same points: what not to share with an AI, not pressing the feedback thumbs when working with private information, and keeping the notebook's access restricted.

## The pages

| Page | Who it's for |
|---|---|
| [`/`](https://s-minaya.github.io/las-tres-eras/) | Customers: the bakery's website, with its public documents |
| [`/taller/`](https://s-minaya.github.io/las-tres-eras/taller/) (the workshop) | Me, on the projector: the day in order, with each part's documents and instructions ready to copy |
| [`/alumnos/`](https://s-minaya.github.io/las-tres-eras/alumnos/) (attendees) | Attendees: creating their notebook in four steps, and the backup documents |
| [`/empleados/`](https://s-minaya.github.io/las-tres-eras/empleados/) (the team) | Everyone: the faces behind the "Who's who" in the employee handbook |

The last three aren't linked from the bakery's website.

## Decisions

- **Designed for people who aren't confident with technology.** Each step on `/alumnos/` has its own screenshot with the button highlighted, and anything you need to type is copied with a button. In the workshop we never said *prompt*: we said *encargo*, the everyday Spanish word for a task you hand to someone.
- **Attendees get their own page.** `/alumnos/` has only what they need; my instructions stay on `/taller/`, so the exercise doesn't arrive already solved.
- **Nobody should think it's real.** The pages ask search engines not to show them, and there's no Instagram or WhatsApp: a made-up account name could belong to someone.
- **Other people's work stays where it is.** Real documents aren't copied onto the site, because they belong to others; they open from their own source. The exception is the Spanish Constitution, which isn't under copyright.
- **PDFs the AI can read.** I checked that the text of every PDF can be extracted, accents and euro signs included, because that's what Gemini Notebook reads.
- **Live opening hours.** The home page says whether the bakery is open right now and when it opens next, Christmas days included, and each workshop greys out once its date has passed. You can try another date: `?fecha=2026-12-24T15:30`.
- **Tested on a laptop with Windows display scaling at 125 %** and on a large screen.

## How it's built

- HTML, CSS and JavaScript, with no frameworks or dependencies.
- The site follows the bakery's day: the background goes from night to day and back to night, the header changes with it, and the plate on the home page turns as you scroll. With reduced motion turned on, it stays still.
- Images in WebP at several sizes; the fonts (Gloock and Karla) are self-hosted.
- The photos, logo and team portraits were made with ChatGPT; the colour palette was taken from the photos.
- The PDFs are generated from Markdown texts by a Node script that isn't in this repository.
- Published with GitHub Pages.

## Running it locally

With a local server, from the repository folder:

```
python -m http.server 8765
```

Then open `http://localhost:8765/` in your browser.

## Credits

The real documents belong to their authors and are linked from their source. The Gloock and Karla fonts are licensed under the SIL Open Font License.

---

Made by **Sofía Minaya**, with lots of ☕ · [LinkedIn](https://www.linkedin.com/in/sofia-minaya/)
