# Portfolio

Personal portfolio built with **Next.js**, **React**, and **Tailwind CSS**.

- **Hero redesign**: animated “BlurText” name reveal, fixed menu, and theme toggle
- **Sections**: Services (Landing pages + E‑commerce), Projects, Experience, Skills, Education, Contact
- **Data-driven**: edit your content in `lib/portfolio-data.ts`

## Tech stack

- **Framework**: Next.js
- **UI**: React + Tailwind CSS
- **Theme**: `next-themes` (class-based dark mode)
- **Icons**: `lucide-react`

## Run locally

Install dependencies:

```bash
npm install
```

Start dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Customize content

Most of the content is centralized in:

- `lib/portfolio-data.ts` (name, title, links, projects, experience, education, etc.)

Homepage UI:

- `app/page.tsx`

Global styles:

- `app/globals.css`

## Build & deploy

Build:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

Deploy options:

- **Vercel** (recommended for Next.js projects)
- Any Node.js hosting that supports running `next start`
