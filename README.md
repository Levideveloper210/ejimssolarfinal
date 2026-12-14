# Ejims Solar Solutions

One-page React + Vite + Tailwind CSS website for Ejims Solar Solutions, Owerri.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Deploy to Vercel
1. Extract this ZIP.
2. Upload **the contents of this folder** to the top level of your GitHub repository. The repository root must contain `package.json`, `index.html`, `tsconfig.json`, `vite.config.ts`, `src/`, and `public/` side by side.
3. In Vercel, import that GitHub repository.
4. Set **Root Directory** to `./` (the repository root).
5. Framework Preset: Vite. Build Command: `npm run build`. Output Directory: `dist`.
6. Deploy.

### Important: fixing TS18003 / "No inputs were found"
This error occurs when Vercel runs the build from a directory that does not contain the project's `src` folder. Do not upload the enclosing project folder as a nested folder in the repository. The `src` folder must be directly beside `tsconfig.json`. If you intentionally keep the project inside a subfolder named `ejims-solar-site`, set Vercel's Root Directory to `ejims-solar-site` instead.

## Business contact links
- Calls: `tel:+2349071459656`
- WhatsApp quotes: `https://wa.me/2348147774836`
