# Réda Alidrissi-Omari — Portfolio

My personal portfolio: a Persona-style menu over a retro-console (PS1 / Sega Saturn) night beach, with a light CRT filter.

**▶ Live site: https://coco-jambo.github.io/portfolio-website/**

![Main menu: a moonlit pixel-art beach with a slanted Persona-style menu](docs/menu.png)

![Experience page: screenshot of the experience page](docs/exp.png)

![Projects page: screenshot viewer on the left, project details on the right](docs/projects.png)

## About

I'm a Computer Engineering student at McGill University (Minor in Applied Artificial Intelligence),
based in Montreal. The site holds my education, experience, projects, skills and volunteering,
laid out like a videogame menu.

## How it's built

Plain **HTML, CSS and JavaScript**.

- **The beach is rendered in software.** `js/scene/` draws a small 3D scene at 480×300 into a
  `<canvas>` every frame, pixel by pixel, then the browser scales it up with nearest-neighbour filtering.
  It borrows tricks from the PS1, Saturn and Genesis:
  - the sea and sand are a flat plane projected per pixel (like the Sega Saturn's "infinite floor"), with wave lines that thin out toward the horizon and a per-row sway like old raster effects
  - the moon, islands and palm trees are low-poly triangles with vertex snapping and Gouraud shading, drawn by a tiny triangle rasteriser
  - colours are cut down to 15-bit with 4×4 ordered (Bayer) dithering, like the PS1's GPU
  - a barrel-distortion lookup table bends the image like a curved CRT screen, with red and blue sampled slightly apart for colour fringing at the edges
- **The CRT look** on top (rounded tube corners, scanlines, phosphor grille, glare, flicker) is a single CSS overlay. It can be switched off with the *CRT ON/OFF* button.
- **The pages** are generated from one data file, `js/content.js`, by small ES modules (one per page). Navigation uses the URL hash (`#/projects/2`), so the back button and direct links work.
- **Accessible by default:** keyboard navigation everywhere, and visitors with *reduce motion* turned on get a still background with no animations.

The whole site, fonts included, is under 200 KB.

```
index.html          page skeleton
js/main.js          starting point: switches everything on
js/content.js       all the text (CV content)
js/pages/           one file per page (menu, education, experience, projects...)
js/scene/           the animated retro beach (sky, sea, palms, CRT bend...)
js/*.js             navigation, keyboard, CRT button, music player
css/                one stylesheet per part of the site
fonts/              self-hosted pixel fonts
```

## Controls

| Where       | Keyboard                                  | Controller                     |
|-------------|-------------------------------------------|--------------------------------|
| Menu        | ↑ ↓ to choose, Enter to open              | D-pad / stick, A to open       |
| Any page    | Esc to go back to the menu                | B                              |
| Experience  | ↑ ↓ to switch job                         | D-pad / stick                  |
| Projects    | ← → for images, Q / E to switch project   | D-pad / stick, LB / RB         |

Everything also works with the mouse, the mouse wheel and touch (swipe through screenshots).
Controllers (Xbox, PlayStation, Switch Pro...) are picked up after the first button press.

*There might be a secret somewhere on the beach.* 🌙

## Running it locally

The JavaScript uses ES modules, which browsers only load from a web server
(double-clicking `index.html` won't work). Serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

or, in VS Code, use the **Live Server** extension (right-click `index.html` → *Open with Live Server*).

## Privacy

Visits are counted with [GoatCounter](https://www.goatcounter.com): no cookies, and no personal data is collected or stored.

## Credits

- Fonts: [Jersey 10, Jersey 20](https://fonts.google.com/specimen/Jersey+10) and
  [Silkscreen](https://fonts.google.com/specimen/Silkscreen), from Google Fonts under the SIL Open Font License.
- Visual style inspired by the menus of *Persona 5* and by 32-bit era console graphics.
- All art on the site is generated in code.
- Claude Code was used to learn about the different techniques used on the website, and was used to make the website with my supervision, guidelines and feedback.

## License

The code is released under the [MIT License](LICENSE): feel free to reuse the renderer,
the CRT effect or the page system in your own projects.

The personal content (the CV text in `js/content.js`, project screenshots and music) is mine
and not covered by the MIT License. The fonts keep their own SIL Open Font License.

## Contact

[LinkedIn](https://www.linkedin.com/in/redaao) · [GitHub](https://github.com/Coco-Jambo)
