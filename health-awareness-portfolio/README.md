# Health Education and Awareness — E-Portfolio

Static site. No build step, no npm, no dependencies.

## How to open it
1. Unzip the folder.
2. Open the folder in VS Code.
3. Double-click `index.html` — or install the "Live Server" extension, right-click
   `index.html` and choose "Open with Live Server".

## Folder structure
- `index.html` — all the content and section markup
- `css/style.css` — colors, typography, layout, dark mode
- `js/main.js` — theme toggle, mobile menu, scroll reveals, tabs, image viewer

## Editing
- Text: `index.html`
- Colors and fonts: the `:root` and `html.dark` blocks at the top of `css/style.css`
- Interactions: `js/main.js`

## Seminar photos
The six seminar cards are placeholders. Replace the `.photo-card__frame` contents with
`<img src="images/your-photo.jpg" alt="...">`, add an `images` folder, and add
`data-src="images/your-photo.jpg"` to the matching card button so it opens in the viewer.

Presented by Niña Mae B. Engbino and Eljay P. Bulawan, BSIT - B21A.
