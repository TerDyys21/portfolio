# Personal portfolio

A responsive portfolio website for a Computer Science student, built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Add your information

Everything personal is in one file: **`src/content/portfolio.ts`**. Text in `[square brackets]` is a placeholder and is highlighted on the site until you replace it.

| What | How |
| --- | --- |
| Text, skills, projects, education, links | Edit `src/content/portfolio.ts` |
| Resume | Run `npm run resume` to create the PDF from `portfolio.ts`, or replace `public/resume.pdf` with your own |
| Profile photo | Add it to `public/`, for example `public/profile.jpg`, then set `photo: "/profile.jpg"` |
| Project screenshots | Add them to `public/projects/`, then set `image: "/projects/senas.png"` |
| Colors | Edit the tokens at the top of `src/app/globals.css` |

Also read through the sentences that are already written, and change anything that doesn't sound like you or isn't accurate.

To list everything still missing:

```
npm run check:content
```

Remove a section's sample entry if it doesn't apply to you. An activity group with `entries: []` disappears from the site. Delete the extra projects if you don't need them.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. The page updates when you save a file.

If PowerShell says that running scripts is disabled, type `npm.cmd` instead of `npm`, or use Command Prompt.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for editing |
| `npm run build` | Creates the production version and checks types |
| `npm start` | Runs the production version |
| `npm run lint` | Checks code quality |
| `npm run check:content` | Lists missing information |
| `npm run resume` | Creates `public/resume.pdf` from your information, replacing the current one |

## Set up the contact form

The form works in one of two ways:

1. **Email app (default).** Set `email` in `src/content/portfolio.ts`. Sending opens the visitor's email app with the message filled in.
2. **Direct delivery (recommended).** Create a form with a service such as [Formspree](https://formspree.io), copy `.env.example` to `.env.local`, and set `NEXT_PUBLIC_CONTACT_ENDPOINT` to the form's address. Messages then arrive in your inbox without leaving the site.

Restart or rebuild the site after you change an environment variable.

## Put it on GitHub

1. Install [Git](https://git-scm.com/downloads).
2. Create an empty repository on GitHub, without a README.
3. In the project folder, run these commands with your own repository address:

```
git init
git add .
git commit -m "Create portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

`node_modules`, build output, and `.env` files are ignored automatically. A public repository also makes your resume and contact details public, so include only what you want anyone to see.

## Deploy

### Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New > Project** and import the repository. The default settings are correct.
3. Add the environment variables from `.env.example`, then deploy.

### Netlify

1. Sign in at [netlify.com](https://www.netlify.com) with GitHub.
2. Choose to add a new project from an existing repository. Netlify detects Next.js by itself.
3. Add the environment variables from `.env.example`, then deploy.

After the first deployment, set `NEXT_PUBLIC_SITE_URL` to your published address and deploy again, so search engines and link previews use the right one. Every later push to `main` updates the site.

## Project structure

```
public/               Resume, photo, and project screenshots
scripts/              Missing-content checker
src/
  app/                Page, metadata, sitemap, robots, and link preview image
  components/
    artwork/          Built-in project artwork
    effects/          Moving background and menu arrival effect
    layout/           Header, footer, theme toggle, social links
    sections/         One component per page section
    ui/               Reusable buttons, tags, section, and motion
  content/            Your information (portfolio.ts) and its types
  hooks/              Active section tracking
  lib/                Site settings and form validation
```
