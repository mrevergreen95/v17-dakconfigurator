# Project memory

## Product intent & audience

- Bedrijfswebsite voor **ABC Loodgieter** (abcloodgieter.nl), loodgietersbedrijf in Heerlen (Parkstad, Limburg). Site-taal: Nederlands. Doel: leads via aanvraagformulier, bellen en WhatsApp; nadruk op lokale SEO en 24/7 spoedservice.
- Diensten in 5 categorieën (Lekkages & Spoed 24/7; Verstoppingen & Riolering incl. camera-inspectie; Water- & Gasleidingen; CV-ketel & Verwarming; Sanitair & Badkamer); 6 specialisaties als uitgelichte "flagship"-pagina's.
- Contact: telefoon 0612342596, e-mail info@absloodgieter.nl (mogelijke typfout t.o.v. domein), vestiging Heerlen. Review-pagina op /review.
- Geen prijzen op de site; copy richt zich op vakmanschap, snelheid en maatwerkoffertes.
- **Interactieve multi-stap configurator** met twee flows: **Dakkapel** (7 stappen: situatie → dakconstructie → breedte/ruimte → materiaal & kleur → binnenafwerking & beglazing → comfortopties → contact) en **Dakrenovatie** (6 stappen: daktype → materiaal → oppervlakte → PIR-isolatie → extra werkzaamheden → contact), met gestructureerde overzichtskaart + "Gewenste uitvoertermijn"-selector op de contact-stap.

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
- **Configurator-UX (studio-stage)**: start-scherm met tegels (Dakkapel "3D Studio"-badge, Dak "ISDE"-badge) + "Lekkage/reparatie/terugbel"-kaart. Live stage met spec-pill, dynamische badges ("✓ ISDE-voordeel" bij PIR), en bottom bar: bij dakkapel 5 quick-preview kleurcirkels (Antraciet, Wit, Crème, Zwart, Houtlook) + live spec-tag; bij dak live breadcrumb (daktype, m², isolatie). Single-choice stappen auto-advanced direct; multi-select chips togglen merk-border + vinkje. Prijs-badges (Basis / + € x) alleen zichtbaar bij `showConfiguratorPrices`. Contact-stap: overzichtskaart met 48px thumbnail, chip-lijst, richtprijs-bandbreedte (97–105% afgerond) en 4-pill uitvoertermijn-selector.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; UI via Lucide-iconen; `@/`-alias per .bolt/prompt (niet herhaald).
- Leads via bestaande Webdash webhook-router naar portal + notificaties; formulier comprimeert foto's in de browser, met offline-herstel, foutafhandeling, honeypot, floating labels, 3-block progressive disclosure, callback-flow, 3-button success en reset — allemaal behouden in de configurator.
- **Configurator is image-based (geen Three.js)**: 7 studio-PNG's in `/configurator/` (dk-antraciet, dk-wit, dk-zwart, dk-creme, dk-hout, dak-plat, dk-schuin), allemaal ge-preload voor flicker-vrije wissels. Mapping: dakkapel per uitvoering; `dk-creme` krijgt inline `scaleX(-1)` voor consistente 3/4-oriëntatie. Dak: "Plat dak" en "Garage/schuur/overkapping" → `dak-plat(1).png` (echte bestandsnaam); "Schuin pannendak" en "Combinatie" → `dk-schuin.png`. Three.js uit package.json verwijderd.
- **Prijsschakelaar**: `company.showConfiguratorPrices` bepaalt of alle bedragen zichtbaar zijn. Dak-totaal = m²-midpoint × (materiaalRate + isolatieRate) + extra's, getoond als afgeronde bandbreedte (97–105%).
- Configuratie via `state.vraagN_*`-velden + volledige specificatie-samenvatting vooraan in `omschrijving` in `buildPayload()`; samenvatting + richtprijs ook in het WhatsApp-bevestigingsbericht.
- SEO: unieke pagina per dienst en plaats; kruisverwijzingen; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamische sitemap, robots.txt, canonicals, LCP-preload. Blog-engine met 3-4 seed-artikelen; statische pagina's: Contact, Over Ons, Privacy (AVG), Voorwaarden, /review.
- Build van alle 49 pagina's geslaagd; bundel geverifieerd op prijsengine, studio-header, RAL-namen, renders en WhatsApp-direct-knop.

## Open questions & assumptions

- E-mailadres: info@absloodgieter.nl vs. info@abcloodgieter.nl (vermoedelijke typfout).
- Apart WhatsApp-nummer of gewoon 0612342596?
- Merkkleurrichting nog niet gekozen (donkerblauw + oranje vs. klassiek loodgieters-blauw).
- Openingstijden onbekend; assumptie "24/7 bereikbaar" tot gebruiker iets anders meldt.
- Google-review-URL en Telegram-ID ontbreken; velden blijven leeg tot aangeleverd.
- Aanrijtijden op kaart zijn zone-aannames; wachten op correcte tijden per plaats.
- Status `showConfiguratorPrices` (aan/uit) en de image-based configurator nog niet door gebruiker visueel gevalideerd.