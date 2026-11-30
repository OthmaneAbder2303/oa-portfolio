# Othmane Abderrazik — Portfolio

Personal portfolio of Othmane Abderrazik, a Data Scientist at The Adecco Group in Lyon. It presents work across data science, analytics, data engineering, AI and generative AI, alongside a long-standing practice in software development.

[Live portfolio](https://othmane-portfolio.app) · [GitHub profile](https://github.com/OthmaneAbder2303) · [LinkedIn](https://www.linkedin.com/in/oa23/)

## Highlights

- Responsive portfolio with project, experience, education, skills, awards, and certification sections.
- English, French, and Arabic content, including right-to-left layout support.
- Light and dark themes.
- Project cards with technology details, institution branding, and expanded details.
- Accessible navigation and dialogs, with reduced-motion support.

## Technology

- **Application:** React 18, TypeScript, Vite
- **UI and styling:** Tailwind CSS, shadcn/ui, Radix UI, Lucide
- **Routing and animation:** React Router, Framer Motion

## Run locally

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Setup

```bash
git clone https://github.com/OthmaneAbder2303/oa-portfolio.git
cd oa-portfolio
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit -p tsconfig.app.json` | Check application types |

## Project structure

```text
src/
├── assets/                 Images, logos, and project artwork
├── components/
│   ├── portfolio/          Portfolio sections
│   └── ui/                 Reusable UI components
├── contexts/               Language context and translations
├── pages/                  Route-level views
├── App.tsx                 Application shell and routes
├── index.css               Global styles and theme tokens
└── main.tsx                Application entry point
```

## Updating content

- Edit portfolio copy and English, French, and Arabic translations in `src/contexts/LanguageContext.tsx`.
- Update project and skill data in `src/components/portfolio/Projects.tsx` and `src/components/portfolio/Skills.tsx`.
- Add images and logos under `src/assets/`.

## Production

Run `npm run build` and deploy the generated `dist/` directory to a static hosting provider. Use `npm run preview` to check the production build locally.

## Contact

- **GitHub:** [OthmaneAbder2303](https://github.com/OthmaneAbder2303)
- **LinkedIn:** [oa23](https://www.linkedin.com/in/oa23/)
- **LeetCode:** [othmane232004](https://leetcode.com/u/othmane232004/)
