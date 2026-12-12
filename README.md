# Planet Portfolio

A personal portfolio set on a small pixel-art planet. Visitors walk around it, and each of four regions holds a part of the portfolio:

| Region | Holds |
|---|---|
| City | About me and the résumé |
| Alps | Certifications |
| Ocean | Projects |
| Desert | Blog posts |

Visitors can also type a favourite animal and it moves onto the planet. The planet keeps the 50 newest animals, and older ones become stars.

## Status

Work in progress. Not yet deployed.

## How it's built

- Vite and TypeScript, with no UI framework.
- One canvas, drawn by a small pixel engine written for this project.
- A fixed 24-colour palette. Every sprite is drawn in code, not loaded from image files.
- Portfolio content lives in plain files, so adding a certificate or post doesn't touch the art.

## Run it

    npm install
    npm run dev
