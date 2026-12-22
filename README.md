# JSON-Driven Personal Portfolio Website

**Author:** Reshen Kate B. Bajao — IT 110, Section AIBJ1 (GitHub: EshenKate)
**Repository:** https://github.com/EshenKate/bajao-reshen-portfolio
**Live Site:** https://eshenkate.github.io/bajao-reshen-portfolio/

## Description

A personal portfolio website whose content (profile, about, skills, projects, education, contact and social links) is stored in `data/portfolio.json`. JavaScript loads the file with `fetch()`, parses it with `response.json()`, and builds every section of the page with DOM manipulation. `index.html` contains only the semantic structure and empty containers.

## Technologies

- HTML5 (semantic elements: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- CSS3 (custom properties, Flexbox, CSS Grid, media queries)
- Vanilla JavaScript (ES6+, `fetch`, `async/await`, `IntersectionObserver`)
- JSON
- Git, GitHub and GitHub Pages

## Features

**Core**
- Loads all content from `data/portfolio.json` with `fetch()`
- Checks `response.ok` before parsing, with errors handled by `try/catch`
- Loading spinner while the data loads, and a readable error message with a **Try again** button if loading fails
- Skills, projects, education, social links, interests, goals and CTA buttons are rendered from arrays with `forEach`/`map`
- Adding an item to the JSON needs no HTML or JavaScript changes

**Interactive features**
1. Mobile hamburger menu (closes with Escape or after picking a link)
2. Dark/light mode toggle that is saved in `localStorage` and follows the OS setting by default
3. Project filter buttons generated from the technologies in the JSON
4. Live project search
5. Active navigation link highlighting while scrolling
6. Back-to-top button
7. Copy-email-to-clipboard button
8. Fade-in reveal animation on scroll (turned off when the user prefers reduced motion)
9. 3D parallax hero: the painting, stars, fireflies, photo, card and foreground glows move at different depths as the mouse moves, the card tilts in 3D, and the painting zooms in as you scroll (turned off when the user prefers reduced motion)

**Accessibility**
- Skip link, visible focus styles, `aria-expanded`/`aria-pressed`/`aria-live` attributes
- Descriptive `alt` text for every image, taken from the JSON
- Every interactive element is a real `<button>` or `<a>`

## Design

A storybook theme inspired by the look of Studio Ghibli films. The hero uses an anime-style painting of a canal-side street as its background. By default the page is a moonlit night: the painting gets a blue moonlight tint, with stars and fireflies over it. The toggle switches to daytime and shows the painting in its original colors. Paper cards held on with washi tape and falling leaves carry the theme through the rest of the page.

**Credits**
- Hero background illustration: *[artist name and link to the source]*. It isn't my work and is used here for a class project.
- Fonts: [Kaisei Decol](https://fonts.google.com/specimen/Kaisei+Decol) and [Zen Maru Gothic](https://fonts.google.com/specimen/Zen+Maru+Gothic) from Google Fonts, under the SIL Open Font License.

## Folder Structure

```
├── index.html
├── README.md
├── data/portfolio.json
├── css/style.css
├── js/script.js
└── images/ (profile.jpg, project1.jpg, project2.jpg, project3.jpg)
```

## How to Add a Project

Add a new object to the `"projects"` array in `data/portfolio.json`:

```json
{
  "title": "New Project",
  "description": "What it does and what I learned.",
  "image": "images/project4.jpg",
  "imageAlt": "Screenshot of New Project",
  "technologies": ["HTML", "CSS"],
  "link": "https://github.com/EshenKate/new-project",
  "linkLabel": "View Repository"
}
```

Save the file and refresh the page. The new card appears, and any new technology also gets its own filter button.

## Running Locally

`fetch()` does not work over `file://`, so serve the folder with a local server:

- VS Code: install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**
- Python: `python -m http.server 8000`, then open http://localhost:8000

## Screenshots

| Desktop | Mobile |
|---------|--------|
| ![Desktop view](screenshots/desktop.png) | ![Mobile view](screenshots/mobile.png) |
