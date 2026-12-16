# MaTix

Mobile-first African event ticketing web app (formerly MaTickets): events with video posters, themed tickets, gift card, merchant mode, conferences, seat selection on venue floor plans, and a desktop landscape layout.

## Run

It is a static site: serve this folder and open `index.html`.

```
python3 -m http.server 8000
```

Demo login: `demo` / `demo`.

## Layout

- `index.html` – the built app (minified React bundle plus injected modules).
- `assets/` – posters, poster videos, intro video, artist and speaker photos.
- `src/conference/` – source of the Conferences module (JSX, built with `build.mjs` and injected into `index.html`).
- `src/seatpick/` – seat picker / venue floor plan module (`window.MTSeats`), inlined in `index.html`.
- `src/share/whatsapp-share.js` – WhatsApp share dialog shown after a merchant publishes an event (`window.MXShare`), inlined in `index.html`.
- `src/share/pdf-share.js` – "Save ticket as PDF / send on WhatsApp" on the ticket pass (`window.MXPdf`), inlined in `index.html`.

## Notes

- Orientation: phones are asked to stay upright, desktop must be landscape (an overlay appears otherwise; a web page cannot hard-lock orientation).
- Data is stored in the browser (localStorage keys `matickets:v1`, `matickets:conf:v1`, `matickets:seats:v1`).
