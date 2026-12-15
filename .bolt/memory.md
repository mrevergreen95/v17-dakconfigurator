# Project memory

## Product intent & audience

- Bedrijfswebsite voor **ABC Loodgieter** (abcloodgieter.nl), loodgietersbedrijf in Heerlen (Parkstad, Limburg). Site-taal: Nederlands. Doel: leads via aanvraagformulier, bellen en WhatsApp; nadruk op lokale SEO en 24/7 spoedservice.
- Diensten in 5 categorieën (Lekkages & Spoed 24/7; Verstoppingen & Riolering incl. camera-inspectie; Water- & Gasleidingen; CV-ketel & Verwarming; Sanitair & Badkamer); 6 specialisaties als uitgelichte "flagship"-pagina's.
- Contact: telefoon 0612342596, e-mail info@absloodgieter.nl (mogelijke typfout t.o.v. domein), vestiging Heerlen. Review-pagina op /review.
- Geen prijzen op de site; copy richt zich op vakmanschap, snelheid en maatwerkoffertes.
- **Interactieve 3D-configurator** met twee flows: **Dakkapel** (uitvoering/kleur → breedte/model → afwerking/extra's → contact) en **Dak** (daktype → oppervlakte/isolatie → extra's → contact), met contact-stap + samenvattingsbanner ("Wijzig"-knop).

## Brand personality & voice

- Vakmanschap, betrouwbaarheid, snelheid; zakelijk maar benaderbaar, Nederlands.
- "Loodgieter Heerlen" als zoekwoord-accent in hero-kop.
- Beeldstijl: mensenloze vakwerk- en materiaalfotografie; typografisch merklogo + favicon (geen logo aangeleverd).

## Visual design & UX direction

- Hero met langzaam inzoomende vakwerkfoto, meerstaps aanvraagformulier in de hero (desktop rechts, mobiel onder tekst).
- Vaste mobiele actiebalk (Bellen + Offerte) na hero-scroll; zwevende contactbel op desktop; donkere USP-strip over de hero.
- Specialisatiekaarten, bento-dienstenraster (inklapbaar), galerij-carrousel, blogoverzicht.
- Werkgebied: interactieve Leaflet-kaart (CartoDB-tiles, geen API-keys), merkspeld op Heerlen + spelden op 14 kernen, aanrijtijd-badges, klik op speld → plaatspagina; **geen postcode-invoer bij de kaart**; lazy-load.
- WhatsApp-interceptor: eerst naam + 06-nummer als lead vastleggen, daarna één-tik WhatsApp-bevestiging.
- Dienstpagina's: sticky aanvraagformulier (desktop), formulier in content (mobiel), inhoudsopgave, FAQ-accordion. 15 plaatspagina's met hyperlokale content en ingebedde kaart.
- **Configurator-UX**: start-scherm met twee tegels (Dakkapel-tile met "3D Studio"-badge + RAL-kleurdots; Dak-tile met "ISDE"-badge) plus full-width "Lekkage, reparatie of terugbelverzoek"-kaart. Live studio-stage boven de stappen met overlays: live spec-pill (bijv. "Antraciet RAL 7016 • 3,50 m" / "Plat dak • ca. 55 m²") en dynamische badge ("✓ ISDE-subsidie mogelijk" of "4 raamvakken"). Stappen als kaarten/chips/steppers: RAL-kleurkaarten, breedte-slider (2,00–5,50 m, stap 250 mm, default 3500), raamvakken-stepper (2–5, default 4), m²-slider (15–180, default 55), multi-select comfort-/werkzaamheden-chips; expliciete "Volgende"-buttons. Snelle kleurwissel via swatch-balk onderin de stage (zichtbaar in dakkapel-stappen dk_1–dk_3). Compacte samenvattingskaart met mini-thumbnail boven het contactformulier + "Wijzig"-knop.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; UI via Lucide-iconen; `@/`-alias per .bolt/prompt (niet herhaald).
- Leads via bestaande Webdash webhook-router naar portal + notificaties; formulier comprimeert foto's in de browser, met offline-herstel en foutafhandeling.
- **Configurator is image-based (geen Three.js)**: WebGL-experiment vervangen door 7 voorgeleverde studio-PNG's in `/configurator/` (dk-antraciet, dk-wit, dk-zwart, dk-creme, dk-hout, dak-plat, dak-schuin). Alle 7 worden ge-preload voor flicker-vrije wissels. Mapping: dakkapel per uitvoering (dkUitvoering); `dk-creme` krijgt inline `scaleX(-1)` zodat de 3/4-dakoriëntatie matcht met de andere renders; dak per dakType ("Aanbouw/Uitbouw" hergebruikt `dak-plat.png`). Echte bestandsnaam `dak-plat(1).png` wordt gebruikt voor het platte-dak render. Three.js + types uit package.json verwijderd; alleen DOM-updates, dus licht en snel.
- Configuratie wordt via `state.vraagN_*`-velden + volledige samenvatting vooraan in `omschrijving` in `buildPayload()` naar Webhook/CRM/Telegram gestuurd.
- SEO: unieke pagina per dienst en plaats; kruisverwijzingen; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamische sitemap, robots.txt, canonicals, LCP-preload.
- Blog-engine met automatisch overzicht/sitemap; 3-4 seed-artikelen. Statische pagina's: Contact, Over Ons, Privacyverklaring (AVG), Algemene Voorwaarden, /review.
- Build van alle 49 pagina's geslaagd (incl. configurator); dependency-manifest opgeschoond.

## Open questions & assumptions

- E-mailadres: info@absloodgieter.nl vs. info@abcloodgieter.nl (vermoedelijke typfout).
- Apart WhatsApp-nummer of gewoon 0612342596?
- Merkkleurrichting nog niet gekozen (donkerblauw + oranje vs. klassiek loodgieters-blauw).
- Openingstijden onbekend; assumptie "24/7 bereikbaar" tot gebruiker iets anders meldt.
- Google-review-URL en Telegram-ID ontbreken; velden blijven leeg tot aangeleverd.
- Aanrijtijden op kaart zijn zone-aannames; wachten op correcte tijden per plaats.
- Gebruiker heeft de image-based configurator (incl. Creème Wit-spiegeling en bestandsnaam `dak-plat(1).png`) nog niet visueel gevalideerd.