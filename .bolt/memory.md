# Project memory

## Product intent & audience

- Bedrijfswebsite voor **ABC Loodgieter** (abcloodgieter.nl), loodgietersbedrijf in Heerlen (Parkstad, Limburg). Site-taal: Nederlands. Doel: leads via aanvraagformulier, bellen en WhatsApp; nadruk op lokale SEO en 24/7 spoedservice.
- Diensten in 5 categorieën: Lekkages & Spoedreparaties (24/7), Verstoppingen & Riolering (incl. camera-inspectie), Water- & Gasleidingen, CV-ketel & Verwarming (warmtepompen, vloerverwarming), Sanitair & Badkamer. 6 specialisaties als uitgelichte "flagship"-pagina's.
- Contact: telefoon 0612342596, e-mail info@absloodgieter.nl (mogelijke typfout t.o.v. domein), vestiging Heerlen. Review-pagina op /review; Google-review-URL en Telegram-ID nog niet beschikbaar.
- Geen prijzen op de site; copy richt zich op vakmanschap, snelheid en maatwerkoffertes.
- **Nieuw: interactieve 3D-configurator** (Three.js) met twee flows: **Dakkapel** (model → materiaal/kleur → ramen/opties → contact) en **Dak** (daktype → oppervlakte/isolatie → extra's → contact), met contact-stap + samenvattingsbanner ("Wijzig"-knop).

## Brand personality & voice

- Vakmanschap, betrouwbaarheid, snelheid; zakelijk maar benaderbaar, Nederlands.
- "Loodgieter Heerlen" als zoekwoord-accent in hero-kop.
- Beeldstijl: mensenloze vakwerk- en materiaalfotografie; typografisch merklogo + favicon (geen logo aangeleverd).

## Visual design & UX direction

- Hero met langzaam inzoomende vakwerkfoto, meerstaps aanvraagformulier in de hero (desktop rechts, mobiel onder tekst).
- Vaste mobiele actiebalk (Bellen + Offerte) na hero-scroll; zwevende contactbel op desktop; donkere USP-strip over de hero.
- Specialisatiekaarten, bento-dienstenraster (inklapbare categorieën), galerij-carrousel, blogoverzicht.
- Werkgebied: interactieve Leaflet-kaart (CartoDB-tiles, geen API-keys), merkspeld op Heerlen + spelden op 14 kernen, aanrijtijd-badges, klik op speld → plaatspagina; **geen postcode-invoer bij de kaart**; lazy-load.
- WhatsApp-interceptor: eerst naam + 06-nummer als lead vastleggen, daarna één-tik WhatsApp-bevestiging.
- Dienstpagina's: sticky aanvraagformulier (desktop), formulier in content (mobiel), inhoudsopgave, FAQ-accordion. 15 plaatspagina's met hyperlokale content en ingebedde kaart.
- **3D-configurator-UX**: wit studio-šcene (Three.js) met sleepbare rotatie (3/4-hoek ↔ voorzijde), live spec-pill (bijv. "3,50 m • Traditioneel"), onderbalk met huidige configuratie; stappen als kaarten/pills/steppers (RAL-kleurcirkels, chips voor extra's, breedte- en m²-sliders); expliciete "Volgende"-buttons per stap; start-scherm "Stel uw dakproject in 3D samen" met 3D Live-/ISDE-badges. PIR-isolatielaag animeert in dikte bij selectie. Three.js lazy geladen alleen binnen configurator.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; UI via Lucide-iconen; `@/`-alias per .bolt/prompt (niet herhaald).
- Leads via bestaande Webdash webhook-router naar portal + notificaties; formulier comprimeert foto's in de browser, met offline-herstel en foutafhandeling.
- Configurator: Three.js (v0.170) via npm toegevoegd; canvas met `sizeObserver` + resize na reveal, `pixelRatio` capped op 2; witte studio-achtergrond met hemisphere + key/rim directional lights; exacte meetkundige modellen (dakkapel met schuine 40° dakuitsnijding, keramische dakpannen in rijen, wangmuren in RAL-kleuren, kozijnvakken met fysiek glas; plat-dak cutaway met PIR/EPDM/trim/lichtkoepel en schuin-dak cutaway met gorden, goten, loodwerk). Configuratie wordt via `state.vraagN_*` velden + samenvatting in `omschrijson` in `buildPayload()` naar Webhook/CRM/Telegram gestuurd.
- SEO: unieke pagina per dienst en plaats; kruisverwijzingen; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamische sitemap, robots.txt, canonicals, LCP-preload.
- Blog-engine met automatisch overzicht/sitemap; 3-4 seed-artikelen. Statische pagina's: Contact, Over Ons, Privacyverklaring (AVG), Algemene Voorwaarden, /review.
- Build van alle 49 pagina's geslaagd (incl. configurator met Three.js-bundel).

## Open questions & assumptions

- E-mailadres: info@absloodgieter.nl vs. info@abcloodgieter.nl (vermoedelijke typfout).
- Apart WhatsApp-nummer of gewoon 0612342596?
- Merkkleurrichting nog niet gekozen (donkerblauw + oranje vs. klassiek loodgieters-blauw).
- Openingstijden onbekend; assumptie "24/7 bereikbaar" tot gebruiker iets anders meldt.
- Google-review-URL en Telegram-ID ontbreken; velden blijven leeg tot aangeleverd.
- Aanrijtijden op kaart zijn zone-aannames; wachten op correcte tijden per plaats.
- 3D-drag/rotatie-gevoel nog niet visueel gevalideerd door gebruiker.