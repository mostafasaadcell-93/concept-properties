# Concept Properties — demo site

Pitch demo for **Concept Properties** (Naji Mounayer) — buy, rent, sell or rent out property in Lebanon.

Static HTML/CSS/JS, no build step. Open `index.html` or deploy the folder as-is.

## Structure

| Path | What |
|---|---|
| `index.html` | Views: Home, Properties, Listing, About, Contact (hash routing) |
| `assets/css/site.css` | Design: red / white / charcoal, signature Price · Location · Facility bar |
| `assets/js/data.js` | `CP_MEDIA`, `CP_LISTINGS`, `CP_CONTACT` — edit listings here |
| `assets/js/i18n.js` | Arabic dictionary + RTL toggle |
| `assets/js/site.js` | Routing, filters, listing pages, lightbox, map, WhatsApp forms, intro |
| `assets/media/` | Photos (WebP, with tiny blur-up placeholders) |
| `assets/img/` | Icon + OG image |

## Listings

- 3 real listings: Achrafieh (rent), Beit Mery compound (rent), Sfeyla land (sale)
- 4 sample listings flagged `sample: true` (shown with a "Sample" tag) — replace with real ones

All enquiry forms open WhatsApp to +961 3 276 426 with the message pre-filled.
