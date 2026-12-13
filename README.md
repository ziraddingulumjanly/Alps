#Update 
Now play mobile version [Alps Swipe](https://ziraddingulumjanly.github.io/Alps-Swipe/)


# Atlas Practice

A polished, framework-free world geography game for learning countries, capitals, area, and location.
![Cover Image](cover.png)

## Features

- 197-country practice set
- Clickable SVG country shapes
- Separate markers for tiny countries and island states
- Three learning modes: Identify, Find, and Explore
- Randomized 20, 40, 100 and full-world challenges with three lives, sounds, badges, statistics and mistake review
- Each new attempt shuffles countries without repeats; achievement progress and sound preferences are saved locally
- Capital city, area, continent, and subregion facts for all 197 quiz countries
- Continent-based map colors
- Clickable continent filters
- Optional classic neutral map style
- Zooming, panning, country search, answer aliases, scoring, streaks, and saved progress
- Responsive desktop and mobile layout
- Dark mode by default, with a light mode toggle and saved theme preference
- Fully static: no framework, package manager, backend, database, or API key
- GitHub Pages deployment workflow included

## Run locally

### Simplest method

Open `index.html` directly in Chrome, Edge, Firefox, or Safari.

### Recommended during development

Use a local static server so browser behaviour matches GitHub Pages:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

VS Code's **Live Server** extension also works well.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Put the project files in the repository root.
3. Push the project to the `main` branch.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, select **GitHub Actions** as the source.
6. Open the **Actions** tab and wait for the `Deploy to GitHub Pages` workflow to finish.

The included workflow is located at:

```text
.github/workflows/deploy-pages.yml
```

Every push to `main` deploys the current site automatically. The workflow can also be run manually from the Actions tab.

## Project structure

```text
atlas-practice/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── .nojekyll
├── app.js
├── challenges.js
├── country-info.js
├── favicon.ico
├── icon-192.png
├── logo.png
├── index.html
├── map-data.js
├── site.webmanifest
├── styles.css
└── theme.js
```

## Customization

### Change continent colors

Edit these variables near the top of `styles.css`:

```css
--africa: #f2a071;
--asia: #e6bf58;
--europe: #9c8bd8;
--north-america: #61b7dc;
--south-america: #6fc08f;
--oceania: #e98aa4;
```

### Add another learning fact

1. Add the field to each country in `country-info.js`.
2. Add a matching element to the fact grid in `index.html`.
3. Populate that element inside `showCountryFacts()` in `app.js`.

### Change the repository branch

The deployment workflow currently runs on pushes to `main`. Change the branch under `on.push.branches` in `.github/workflows/deploy-pages.yml` if your repository uses a different default branch.

## Data notes

Country boundaries come from a low-resolution Natural Earth dataset. Tiny sovereign states that are absent or difficult to click at world scale are represented by fixed-size map markers.

Capital and area values are static learning references. Countries with multiple capitals, disputed claims, or separate government seats are labelled with a short note. Area definitions can vary slightly by source. See `LICENSES.md` for attribution and licensing notes.

## Languages

Use the AZ / EN header button to switch between English and Azerbaijani. The selected language is saved in the browser. Country names, capitals, regions, practice, challenges, badges, statistics and feedback are localized. Both language versions accept country names in either language (including common aliases and Azerbaijani letters). Map identifiers, scores, badges and stored progress are shared. Changing language reloads the current section and is disabled during an active challenge. The original geographic data is unchanged; localized display names and capital spellings are in `i18n.js`.
