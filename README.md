# Lynton Oreb Portfolio

A responsive cinematic portfolio for Lynton Oreb, built with React, Vite, GSAP, and CSS.

The site presents Lynton’s developer journey through a full-screen introduction, a fixed editorial navigation, and continuous page sections for projects, writing, skating, and contact.

## Features

- Scroll-scrubbed GSAP hero opening and split transition
- Reversible section, timeline, card, and contact reveals tied to scroll progress
- Fixed responsive navigation with active-section highlighting
- Editorial hero, about, timeline, projects, blog, skating, and contact sections
- ScrollTrigger pinning, scrubbed transitions, and reversible reveals
- Responsive desktop, tablet, and mobile layouts
- Keyboard-visible focus styles
- Required-field and email-format contact validation
- Clear placeholders for assets and integrations that are not yet configured

## Technology

- React 19
- Vite 8
- JavaScript
- CSS
- GSAP and ScrollTrigger
- Browser Session Storage

## Project structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── Blogs.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── IntroAnimation.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── Skating.jsx
│   └── Timeline.jsx
├── data/
│   └── portfolioData.js
├── styles/
│   ├── global.css
│   ├── hero.css
│   ├── navbar.css
│   ├── responsive.css
│   └── sections.css
├── App.jsx
├── index.css
└── main.jsx
```

## Run locally

Requirements:

- Node.js 20 or newer
- npm

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

Create a production build:

```powershell
npm run build
```

Preview the production build:

```powershell
npm run preview
```

Check source files with Oxlint:

```powershell
npm run lint
```

## Editing portfolio content

### Personal details

Update the hero copy and portrait markup in [src/components/Hero.jsx](src/components/Hero.jsx).

Update the About and timeline copy in:

- [src/components/About.jsx](src/components/About.jsx)
- [src/components/Timeline.jsx](src/components/Timeline.jsx)

Update the navigation order in [src/data/portfolioData.js](src/data/portfolioData.js).

### Projects and blogs

Edit the project and article arrays in [src/data/portfolioData.js](src/data/portfolioData.js).

Project links and blog links can be added to the data model and rendered through:

- [src/components/Projects.jsx](src/components/Projects.jsx)
- [src/components/Blogs.jsx](src/components/Blogs.jsx)

### Portrait

The existing portrait is served from:

```text
public/previews/lynton_oreb.jpeg
```

Replace this file or update the image source in [src/components/Hero.jsx](src/components/Hero.jsx). Keep the replacement image in `public/` so Vite can serve it from a root-relative path.

### Resume

Place a real PDF at `public/resume.pdf`, then update [src/components/Navbar.jsx](src/components/Navbar.jsx) from the placeholder label to a link with:

```jsx
<a className="resume-link" href="/resume.pdf" download>
  Download resume
</a>
```

### Contact form

[src/components/Contact.jsx](src/components/Contact.jsx) currently provides validation and an explicit configuration message. It does not simulate a successful submission.

Connect it to an email service or backend before collecting real messages. Never place private API keys or credentials directly in frontend React code.

### Skating content

Update the heading and supporting statement in [src/components/Skating.jsx](src/components/Skating.jsx). The supplied data does not include verified achievements or statistics, so placeholders should remain until real information is supplied.

## Animation and accessibility

The main GSAP setup and ScrollTrigger cleanup are organised in [src/App.jsx](src/App.jsx). Every animation is tied to scroll progress and reverses naturally when scrolling upward. Components use semantic HTML, the navigation supports keyboard focus, and nonessential motion is disabled through `prefers-reduced-motion`.

## Asset guide

Place public, browser-served assets in `public/`:

```text
public/
├── previews/
└── favicon.svg
```

Use descriptive alt text for real photographs and replace placeholder labels before deployment.
