# DJ NovaPulse

Official site of DJ NovaPulse — a fictional Dhaka-based DJ/producer playing Bangla-fusion house, melodic techno and festival sets across Bangladesh, with international dates in Kolkata, Dubai, Kuala Lumpur and London.

## What's inside

- **Home** — hero with latest release, featured live mix, next gigs, releases, stats, press quotes, fan sign-up by city, newsletter
- **Music** — 16 original releases (singles / EPs / remixes) with search, genre & type filters, sort (newest / most played / BPM), grid–list toggle
- **Track pages** — BPM, key, credits, playable preview, like/save, playlists, buy download
- **Mixes** — 8 recorded live sets with a full player: play/pause, seek, next/prev, queue, volume, playback speed. Audio is synthesised live in the browser with WebAudio (original loops per track tempo/key) — no audio files, nothing copyrighted
- **Tour** — 14 upcoming gigs with search, city/month/type filters, sort, live tickets-left bars, sold-out + waitlist, quantity picker; past shows table
- **Booking** — 4 packages (club / wedding / corporate / festival), live fee estimator (event type, hours, travel city, production add-ons), validated inquiry form with reference code
- **Merch** — 12 products with search/filter/sort, sizes, stock levels
- **Checkout** — one cart for merch + downloads + tickets + membership, promo code **NOVA10** (10% off), bKash / Nagad / card with validation, order confirmation with reference; ticket stock decrements
- **Press kit (EPK)** — short + long bio with copy buttons, downloadable press photos, top tracks, highlights, tech rider, booking/press/management contacts, printable
- **Gallery** — category filter + lightbox with keyboard navigation
- **Fan club** — Free / Pulse / VIP tiers with join flow
- **About, Contact, FAQ** — milestones, validated contact form, accordion
- **Accounts** — signup / login / forgot password with salted-hash passwords stored only in the browser; session persists; header shows account state
- **Dashboard** — tickets, orders, downloads, saved tracks, playlists, booking inquiries, fan-club status, profile edit, CSV export
- Dark midnight-plum theme with ultraviolet + mint accents, light theme toggle, phone-responsive, marquee tour ticker, spinning vinyl logo, animated waveform bars

All state (accounts, cart, orders, tickets, saved tracks, playlists, inquiries, queue) persists in `localStorage`. Prices in ৳.

## Tech

Static HTML/CSS/JS, GitHub Pages compatible. Thin HTML shells (one per page) + one `app.js` renderer + one `style.css`. Images are free-license Pexels photography stored locally — see `images/SOURCES.md`.
