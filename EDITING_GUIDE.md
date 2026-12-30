# Portfolio Editing Guide

All portfolio content lives in **`src/data.json`** and all project images live in **`src/assets/Projects/`**. You never need to edit React/JSX files to add, update, reorder, or remove projects, URLs, experience, or certifications.

---

## Option 1: Visual Editor (Easiest — Recommended)

1. Start the local dev server:
   ```bash
   npm run dev
   ```
2. Open the site and click **Edit** in the navbar (or visit `http://localhost:5173/editor`).
3. Use the tabs to:
   - **Projects**: Add, edit, duplicate, reorder (`↑ Up` / `↓ Down`), or delete projects. Change `GitHub`, `Backend`, and `Live Demo` links, tech stack tags, category, and pick any image from `src/assets/Projects/` (or paste an image URL).
   - **Personal & Links**: Update your resume URL, email, phone, location, role, and social links.
   - **Experience**: Add, edit, or delete work experience entries and bullet points.
   - **Certifications**: Add, edit, or delete certifications.
4. Click **Save to data.json**. Changes write directly to `src/data.json` and live-reload immediately.
5. Commit and push to deploy:
   ```bash
   git add src/data.json src/assets/Projects
   git commit -m "update portfolio content"
   git push
   ```

> **Note:** The `/editor` route, the **Edit** navbar link, and the save endpoint only exist during `npm run dev`. They are completely excluded from `npm run build` and your live deployed site.

---

## Option 2: Edit `src/data.json` Directly

Open `src/data.json` in VS Code and edit the relevant section.

### Add a new project
1. Drop an image (`.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, or `.svg`) into `src/assets/Projects/` — **no import statement needed!** (You can also paste a full `https://...` image URL.)
2. Add an entry to the `"projects"` array in `src/data.json`:

```json
{
  "id": 13,
  "image": "my-new-project.png",
  "title": "My New Project",
  "category": "Full Stack",
  "techStack": ["React.js", "Node.js", "MongoDB"],
  "description": "Short 1–2 sentence summary of what the project does.",
  "ghLink": "https://github.com/Deepak052/my-repo",
  "backendLink": "https://github.com/Deepak052/my-backend-repo",
  "demoLink": "https://my-app.vercel.app"
}
```

- **Hide any button:** Omit `ghLink`, `backendLink`, or `demoLink` (or leave it empty `""`). Buttons only show for valid URLs.
- **Categories auto-update:** Whatever `"category"` string you enter automatically appears as a filter tab on the Projects page.
- **Missing image fallback:** If `"image"` is empty or misspelled, a clean placeholder card displays instead of a broken image.

### Update a URL / demo link / resume link
- Project URLs → edit `ghLink`, `backendLink`, or `demoLink` inside `"projects"`.
- Resume PDF link → edit `"personalInfo"."resumeLink"`.
- GitHub / LinkedIn / Instagram / Email → edit `"socialLinks"`.

### Remove or reorder a project
- **Remove**: Delete the project object from `"projects"` (and optionally delete its unused image from `src/assets/Projects/`).
- **Reorder**: Move the object up or down in the `"projects"` array.
