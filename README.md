# Minister Landing Page

Production-grade bilingual public landing page for a Tamil Nadu minister website.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- next-intl for English and Tamil routes
- Framer Motion animations
- Lucide React icons

## Getting Started

Install dependencies:

```powershell
npm.cmd install
```

Run the development server:

```powershell
npm.cmd run dev
```

Open:

```text
http://localhost:3000/en
http://localhost:3000/ta
```

## Build

```powershell
npm.cmd run build
npm.cmd run start
```

## Project Structure

```text
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
  components/
    layout/
    sections/
    ui/
  data/
    minister.ts
  i18n/
  lib/
  messages/
```

## Content Editing

Static minister content is stored in:

```text
src/data/minister.ts
```

English and Tamil interface strings are stored in:

```text
src/messages/en.json
src/messages/ta.json
```

Replace placeholder minister details, images, schemes, news, gallery items, and contact information before production deployment.
