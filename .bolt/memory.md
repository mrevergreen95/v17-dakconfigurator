# Project memory

## Product intent & audience

- Bedrijfswebsite voor **ABC Loodgieter** (abcloodgieter.nl), loodgietersbedrijf in Heerlen (Parkstad, Limburg). Site-taal: Nederlands. Doel: leads via aanvraagformulier, bellen en WhatsApp; nadruk op lokale SEO en 24/7 spoedservice.
- Diensten in 5 categorieën: Lekkages & Spoedreparaties (24/7), Verstoppingen & Riolering (incl. camera-inspectie), Water- & Gasleidingen, CV-ketel & Verwarming (warmtepompen, vloerverwarming), Sanitair & Badkamer. 6 specialisaties als uitgelichte "flagship"-pagina's.
- Contact: telefoon 0612342596, e-mail info@absloodgieter.nl (mogelijke typfout t.o.v. domein), vestiging Heerlen. Review-pagina op /review; Google-review-URL en Telegram-ID nog niet beschikbaar.
- Geen prijzen op de site; copy richt zich op vakmanschap, snelheid en maatwerkoffertes.

## Brand personality & voice

- Vakmanschap, betrouwbaarheid, snelheid; zakelijk maar benaderbaar, Nederlands.
- "Loodgieter Heerlen" als zoekwoord-accent in hero-kop.
- Beeldstijl: mensenloze vakwerk- en materiaalfotografie; typografisch merklogo + favicon (geen logo aangeleverd).

## Visual design & UX direction

- Hero met langzaam inzoomende vakwerkfoto, meerstaps aanvraagformulier in de hero (desktop rechts, mobiel onder tekst).
- Vaste mobiele actiebalk (Bellen + Offerte) na hero-scroll; zwevende contactbel op desktop; donkere USP-strip over de hero.
- Specialisatiekaarten, bento-dienstenraster (inklapbare categorieën), galerij-carrousel, blogoverzicht.
- Werkgebied-sectie: interactieve Leaflet-kaart (OpenStreetMap/CartoDB-tiles, geen API-keys of accounts) in linker vlak met merkspeld op Heerlen en kleinere spelden op 14 omliggende kernen; info-kaartjes met plaatsnaam + aanrijtijd-badge (±30 min Heerlen, 30–45 min Parkstad-ring, "Zelfde dag" buitenste kernen); klik op speld opent plaatspagina; hover op plaatsnaam-kaart licht speld op. **Geen postcode-invoerveld of formulier bij de kaart** (expliciet verwijderd). Kaart lazy-load bij scroll.
- WhatsApp-interceptor: WhatsApp-knoppen leggen eerst naam + 06-nummer vast als lead; na formulierverzending één-tik WhatsApp-bevestiging.
- Dienstpagina's: sticky aanvraagformulier (desktop), formulier in content (mobiel), inhoudsopgave, FAQ-accordion.
- 15 plaatspagina's met hyperlokale content, buurten, aankomsttijd, ingebedde kaart.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; gebruiker vroeg webdash-template-v17. UI via Lucide-iconen; `@/`-alias per .bolt/prompt (niet herhaald).
- Leads via bestaande Webdash webhook-router naar portal + notificaties; formulier comprimeert foto's in de browser, met offline-herstel en foutafhandeling.
- SEO: unieke pagina per dienst en plaats; kruisverwijzingen diensten ↔ plaatsen ↔ blog; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamische sitemap, robots.txt, canonicals, sociale deel-tags, LCP-preload hero.
- Blog-engine met automatisch bijwerkend overzicht/sitemap; 3-4 seed-artikelen (lekkages opsporen, CV-onderhoud vóór winter, verstoppingen voorkomen).
- Statische pagina's: Contact, Over Ons, Privacyverklaring (AVG), Algemene Voorwaarden, /review.
- Build van alle 49 pagina's geslaagd; kaartversie geïmplementeerd zonder externe API's behalve openbare kaarttiles.

## Open questions & assumptions

- E-mailadres: info@absloodgieter.nl vs. info@abcloodgieter.nl (vermoedelijke typfout).
- Apart WhatsApp-nummer of gewoon 0612342596?
- Merkkleurrichting nog niet gekozen (bijv. donkerblauw + oranje vs. klassiek loodgieters-blauw).
- Openingstijden onbekend; assumptie "24/7 bereikbaar" tot gebruiker iets anders meldt.
- Google-review-URL en Telegram-ID ontbreken; velden blijven leeg tot aangeleverd.
- Aanrijtijden op kaart zijn zone-aannames; wachten op correcte tijden van monteurs per plaats.