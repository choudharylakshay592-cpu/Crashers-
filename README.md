# CRASHERS — Happy New Year 2027

An interactive, animation-rich New Year 2027 web experience built for the **CRASHERS** friend group.

## Features

- **Opening Screen**: Animated 2027 3D typography, live canvas fireworks, confetti, glowing particles, and **ENTER THE CHAOS** transition.
- **8 Personalised Member Pages**: Harshit, Harshansh, Suhani, Saanvi, Lakshay, Gauri, Armaan, and OjasVita — each with unique colour themes, built-in **Group Photo Picker** (choosing from all 22 uploaded photos), photo upload, dark roasts, personalised 2027 messages, and **in-browser editing** (`localStorage` + JSON export/import).
- **The Evidence Locker (22 Real Group Photos)**: Filterable photo gallery (`All Evidence`, `Group Chaos`, `Girls`, `Boys`, `Candid Crimes`) with dark-humour captions and a full-screen lightbox viewer.
- **Interactive Drink Experience**: Choose **Coke** or **Beer (Tuborg)** for animated pouring sequences, golden beer foam head, rising bubbles, and dark-humour commentary.
- **Dark Humour Wall**: Unfiltered Reddit-inspired 2027 cards with scroll reveals and upvote/downvote interactions.
- **Chaos Button**: **DO NOT CLICK THIS BUTTON.** triggers 10 unpredictable funny animations (confetti storms, gravity flips, disco mode, matrix rain, shakes, emoji avalanches, and more).
- **Final Celebration & Accessibility**: Replayable finale with fireworks, confetti, plus controls for **Reduced Motion**, **High Contrast**, and **Pause Particles**.

## How to Customise Messages & Photos

### Option 1: Edit Live Inside the App (Fastest)
1. Click any member card to open their page.
2. Click **Group Photos** to assign any of the 22 real group photos to that person, or click **Upload Photo** for a custom image.
3. Click **Edit Member** to change their tagline, message, dark roast, or resolution.
4. Click **Export JSON** (in the Crashers section header) to download `crashers-2027-data.json` so you can back up or share your edits.

### Option 2: Replace Default Photos & Text in Code (Recommended for Netlify)
1. Place real photos in `public/assets/aistudio/` or `public/photos/`.
2. Open `src/data/crashers.ts` and update each member's `photoUrl`, `message`, `roast`, and `resolution2027`.
3. Rebuild and deploy.

## Deploy Free on Netlify

### Method A: GitHub (Recommended)
1. Push this project to a GitHub repository.
2. Log in to [Netlify](https://app.netlify.com/) → **Add new site** → **Import an existing project**.
3. Pick your repository — `netlify.toml` auto-configures:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**.

### Method B: Drag & Drop
1. Run `npm install && npm run build` locally.
2. Go to [Netlify Drop](https://app.netlify.com/drop) and drag the generated `dist/` folder onto the page.
