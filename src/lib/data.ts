export const company = {
  name: 'ABC Loodgieter',
  clientId: 'abcloodgieter',
  domain: 'https://abcloodgieter.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '06 12 34 25 96',
  phoneLink: 'tel:+31612342596',
  whatsapp: 'https://wa.me/31612342596',
  email: 'info@abcloodgieter.nl',
  leadEmail: 'info@abcloodgieter.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://abcloodgieter.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Heerlerbaan 1',
  postalCode: '6417 CA',
  city: 'Heerlen',
  region: 'Limburg',
  showConfiguratorPrices: true,
  geo: { lat: 50.8866, lng: 5.9817 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: '24/7 bereikbaar' },
    { day: 'Dinsdag', hours: '24/7 bereikbaar' },
    { day: 'Woensdag', hours: '24/7 bereikbaar' },
    { day: 'Donderdag', hours: '24/7 bereikbaar' },
    { day: 'Vrijdag', hours: '24/7 bereikbaar' },
    { day: 'Zaterdag', hours: '24/7 bereikbaar' },
    { day: 'Zondag', hours: '24/7 bereikbaar' },
  ],
  defaultKeywords:
    'loodgieter Heerlen, loodgietersbedrijf Parkstad, loodgieter Limburg, spoed loodgieter Heerlen, sanitair Heerlen, cv-ketel Heerlen',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'lekkages-spoedreparaties', name: 'Lekkages & Spoedreparaties', icon: 'droplet' },
  { slug: 'verstoppingen-riolering', name: 'Verstoppingen & Riolering', icon: 'pipe' },
  { slug: 'water-gasleidingen', name: 'Water- & Gasleidingen', icon: 'wrench' },
  { slug: 'cv-ketel-verwarming', name: 'CV-ketel & Verwarming', icon: 'flame' },
  { slug: 'sanitair-badkamer', name: 'Sanitair & Badkamer', icon: 'bath' },
];

export const services: Service[] = [
  // Lekkages & Spoedreparaties
  { slug: 'waterlekkage-opsporen', name: 'Waterlekkage opsporen en verhelpen', icon: 'droplet', category: 'lekkages-spoedreparaties', shortDesc: '24/7 spoedservice' },
  { slug: 'gaslekkage-repareren', name: 'Gaslekkage opsporen en repareren', icon: 'flame', category: 'lekkages-spoedreparaties', shortDesc: 'Veilig en gecertificeerd' },
  { slug: 'gesprongen-waterleiding-repareren', name: 'Gesprongen waterleiding repareren', icon: 'pipe', category: 'lekkages-spoedreparaties', shortDesc: 'Directe hulp' },
  { slug: 'lekkende-kraan-toilet-sifon', name: 'Lekkende kraan, toilet of sifon verhelpen', icon: 'wrench', category: 'lekkages-spoedreparaties', shortDesc: 'Snel en netjes' },
  // Verstoppingen & Riolering
  { slug: 'afvoer-ontstoppen', name: 'Afvoer ontstoppen', icon: 'pipe', category: 'verstoppingen-riolering', shortDesc: 'Gootsteen, douche, bad, wasmachine' },
  { slug: 'toilet-ontstoppen', name: 'Toilet ontstoppen', icon: 'toilet', category: 'verstoppingen-riolering', shortDesc: 'Vandaag nog verholpen' },
  { slug: 'riool-ontstoppen-reinigen', name: 'Riool ontstoppen en reinigen', icon: 'pipe', category: 'verstoppingen-riolering', shortDesc: 'Professionele reiniging' },
  { slug: 'rioolinspectie-camera', name: 'Rioolinspectie (camera-inspectie)', icon: 'camera', category: 'verstoppingen-riolering', shortDesc: 'Zicht op het probleem' },
  { slug: 'riolering-aanleggen-repareren', name: 'Riolering aanleggen, repareren en vervangen', icon: 'construction', category: 'verstoppingen-riolering', shortDesc: 'Van aanleg tot vervanging' },
  // Water- & Gasleidingen
  { slug: 'waterleidingen-aanleggen-verleggen', name: 'Waterleidingen aanleggen, verleggen en vervangen', icon: 'pipe', category: 'water-gasleidingen', shortDesc: 'Kopervers en meer' },
  { slug: 'gasleidingen-aanleggen-afpersen', name: 'Gasleidingen aanleggen, verleggen en afpersen', icon: 'flame', category: 'water-gasleidingen', shortDesc: 'Volgens geldende normen' },
  { slug: 'buitenkraan-aanleggen-vorstvrij', name: 'Buitenkraan aanleggen en vorstvrij maken', icon: 'snow', category: 'water-gasleidingen', shortDesc: 'Winterklaar gemaakt' },
  { slug: 'waterontharder-installeren', name: 'Waterontharder installeren', icon: 'droplet', category: 'water-gasleidingen', shortDesc: 'Zacht water in heel huis' },
  { slug: 'waterdruk-verbeteren', name: 'Waterdruk verbeteren', icon: 'gauge', category: 'water-gasleidingen', shortDesc: 'Krachtige straal' },
  // CV-ketel & Verwarming
  { slug: 'cv-ketel-installeren-onderhouden', name: 'CV-ketel installeren, vervangen en onderhouden', icon: 'flame', category: 'cv-ketel-verwarming', shortDesc: 'A-merken met garantie' },
  { slug: 'cv-storingen-verhelpen', name: 'CV-storingen verhelpen', icon: 'bolt', category: 'cv-ketel-verwarming', shortDesc: 'Ook vandaag nog' },
  { slug: 'radiatoren-plaatsen-verleggen', name: 'Radiatoren plaatsen, verleggen en vervangen', icon: 'radiator', category: 'cv-ketel-verwarming', shortDesc: 'Design of klassiek' },
  { slug: 'vloerverwarming-aanleggen-spoelen', name: 'Vloerverwarming aanleggen, spoelen en inregelen', icon: 'thermometer', category: 'cv-ketel-verwarming', shortDesc: 'Comfortabele warmte' },
  { slug: 'thermostaat-slimme-verwarming', name: 'Thermostaat en slimme verwarming aansluiten', icon: 'gauge', category: 'cv-ketel-verwarming', shortDesc: 'Slim verwarmen, besparen' },
  { slug: 'hybride-warmtepomp-installeren', name: 'Hybride warmtepomp installeren', icon: 'leaf', category: 'cv-ketel-verwarming', shortDesc: 'Duurzaam en energiebesparend' },
  // Sanitair & Badkamer
  { slug: 'sanitair-monteren-vervangen', name: 'Sanitair monteren en vervangen', icon: 'bath', category: 'sanitair-badkamer', shortDesc: 'Toilet, wastafel, douche, bad' },
  { slug: 'kranen-regendouches-plaatsen', name: 'Kranen en regendouches plaatsen', icon: 'droplet', category: 'sanitair-badkamer', shortDesc: 'Van basiskraan tot regendouche' },
  { slug: 'complete-badkamerinstallatie', name: 'Complete badkamer- en toiletinstallatie', icon: 'bath', category: 'sanitair-badkamer', shortDesc: 'Leidingwerk en afmontage' },
  { slug: 'keuken-leidingwerk-afvoer', name: 'Keuken leidingwerk en afvoer voorbereiden', icon: 'wrench', category: 'sanitair-badkamer', shortDesc: 'Klaar voor uw keukenmontage' },
];

export const specializations = [
  {
    slug: 'waterlekkage-opsporen',
    name: 'Lekkages opsporen & verhelpen',
    image: '/spec-lekkages.webp',
    imageAlt: 'Vakman meet vocht in een muur met een digitale vochtmeter tijdens lekkageopsporing',
    desc: 'Verborgen lekkages vinden zonder slopen, dankzij moderne meettechnieken. Vervolgens verhelpen wij het probleem vakkundig en voorkomen we waterschade.',
  },
  {
    slug: 'afvoer-ontstoppen',
    name: 'Verstoppingen & Riool ontstoppen',
    image: '/spec-riolering.webp',
    imageAlt: 'Professionele rioolontstoppingsspiraal en afvoerleidingen in een technische ruimte',
    desc: 'Van gootsteen tot hoofdriool: wij ontstoppen elke afvoer snel en grondig. Met camera-inspectie controleren wij dat de leiding volledig vrij is.',
  },
  {
    slug: 'cv-ketel-installeren-onderhouden',
    name: 'CV-ketel installatie, onderhoud & storingen',
    image: '/spec-cv.webp',
    imageAlt: 'Moderne cv-ketel met nette koperen leidingen aan een technische muur',
    desc: 'Installatie, vervanging en onderhoud van alle A-merken cv-ketels. Bij storingen zijn wij snel ter plaatse, zodat u weer warm water en verwarming heeft.',
  },
  {
    slug: 'waterleidingen-aanleggen-verleggen',
    name: 'Water- & Gasleidingen aanleggen',
    image: '/spec-leidingen.webp',
    imageAlt: 'Nette koperen waterleidingen en gasleidingen in een nieuw gebouwde spouwmuur',
    desc: 'Nieuwe leidingwerk-aanleg, verlenging en vervanging voor water en gas. Vakkundig afgeperst en volledig volgens de geldende veiligheidsnormen.',
  },
  {
    slug: 'complete-badkamerinstallatie',
    name: 'Sanitair & Badkamer installatie',
    image: '/spec-sanitair.webp',
    imageAlt: 'Strak geplaatste wastafel en kraan in een modern afgewerkte badkamer',
    desc: 'Van los sanitair tot complete badkamerrenovaties. Wij verzorgen het leidingwerk, de installatie en de afmontage tot in het kleinste detail.',
  },
  {
    slug: 'vloerverwarming-aanleggen-spoelen',
    name: 'Vloerverwarming & Radiatoren',
    image: '/spec-vloerverwarming.webp',
    imageAlt: 'Vloerverwarmingsleidingen die worden gelegd op isolatiemateriaal in een nieuwbouwruimte',
    desc: 'Comfortabele vloerverwarming voor de hele woning: aanleg, spoelen en inregelen. Ook plaatsen en vervangen wij uw radiatoren vakkundig.',
  },
];

export interface Location {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  neighborhoods?: string[];
}

export const locations: Location[] = [
  { slug: 'heerlen', name: 'Heerlen', lat: 50.8882, lng: 5.9795, neighborhoods: ['Centrum', 'Heerlerbaan', 'Heerlerheide', 'Heksenberg', 'Molenberg', 'Weltermolen'] },
  { slug: 'kerkrade', name: 'Kerkrade', lat: 50.8658, lng: 6.0625, neighborhoods: ['Centrum', 'Chevremont', 'Haanrade', 'Holz', 'Rolduc'] },
  { slug: 'brunssum', name: 'Brunssum', lat: 50.9453, lng: 5.9694, neighborhoods: ['Centrum', 'Heerlerheide', 'Rumpen', 'Schinveldseweg'] },
  { slug: 'landgraaf', name: 'Landgraaf', lat: 50.8925, lng: 6.0297, neighborhoods: ['Nieuwenhagen', 'Schaesberg', 'Strijthagen', 'Ubach over Worms'] },
  { slug: 'hoensbroek', name: 'Hoensbroek', lat: 50.9219, lng: 5.9278, neighborhoods: ['Centrum', 'Mariarade', 'Terschuren', 'Voerendaalseweg'] },
  { slug: 'sittard', name: 'Sittard', lat: 50.9983, lng: 5.8694, neighborhoods: ['Centrum', 'Overhoven', 'Sittard-Oost', 'Stadsveld'] },
  { slug: 'vaals', name: 'Vaals', lat: 50.7708, lng: 6.0181, neighborhoods: ['Centrum', 'Vaalserberg', 'Wolfhaag'] },
  { slug: 'simpelveld', name: 'Simpelveld', lat: 50.8347, lng: 5.9822, neighborhoods: ['Centrum', 'Bocholtz', 'Huls'] },
  { slug: 'voerendaal', name: 'Voerendaal', lat: 50.8789, lng: 5.9322, neighborhoods: ['Centrum', 'Klimmen', 'Puth', 'Rijckholt'] },
  { slug: 'nuth', name: 'Nuth', lat: 50.9183, lng: 5.8856, neighborhoods: ['Centrum', 'Hulsberg', 'Schimmert', 'Vaesrade'] },
  { slug: 'gulpen', name: 'Gulpen', lat: 50.8147, lng: 5.8894, neighborhoods: ['Centrum', 'Wijlre', 'Slenaken'] },
  { slug: 'merkstein-heerlen', name: 'Merkstein (Heerlen)', lat: 50.9105, lng: 5.988, neighborhoods: ['Merkstein', 'Vrieheide', 'De Dass'] },
  { slug: 'eygelshoven', name: 'Eygelshoven', lat: 50.8931, lng: 6.0592, neighborhoods: ['Centrum', 'Hopel', 'Bleijerheide'] },
  { slug: 'schaesberg', name: 'Schaesberg', lat: 50.8975, lng: 6.015, neighborhoods: ['Centrum', 'Nieuw-Schaesberg'] },
  { slug: 'beekdaelen', name: 'Beekdaelen', lat: 50.9389, lng: 5.9056, neighborhoods: ['Bingelrade', 'Jabeek', 'Onderste vennen', 'Wessem'] },
];

export const galleryImages = [
  {
    src: '/gallery-1.webp',
    alt: 'Strak geplaatste regendouche met antiek-messing mengkraan in een gerenoveerde badkamer',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-2.webp',
    alt: 'Nieuw geïnstalleerde cv-ketel met nette koperen leidingen en gasaansluiting in een berging',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-3.webp',
    alt: 'Vloerverwarmingsmat met gestrekte leidingen die wordt voorbereid voor egaliseren in een nieuwbouwwoning',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-4.webp',
    alt: 'Professionele camera-inspectie van een rioolleiding met beeldschermopname in een kruipruimte',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-5.webp',
    alt: 'Vervangen wastafel met design-mengkraan en spiegelkast in een opgefraste badkamer',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-6.webp',
    alt: 'Zinken dakgoot en afvoerpijp na professionele reiniging en montage aan een woning',
    width: 800,
    height: 450,
  },
];

export const usps = [
  { icon: 'clock', title: '24/7 spoedservice', subtext: 'Ook in de avond, nacht en weekends direct bereikbaar.' },
  { icon: 'bolt', title: 'Snelle hulp in Parkstad', subtext: 'Binnen een uur ter plaatse in Heerlen en omstreken.' },
  { icon: 'star', title: 'Vakmanschap sinds jaar en dag', subtext: 'Gecertificeerde vakmensen, geen onderaannemers.' },
  { icon: 'shield', title: 'Vaste prijzen, maatwerkofferte', subtext: 'Vooraf duidelijk over de kosten, nooit verrassingen.' },
];
