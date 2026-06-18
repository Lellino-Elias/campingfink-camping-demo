import type { CampsiteConfig } from "../types";

/**
 * Campingpark FiNK — Imst, Tirol. Ganzjähriger Campingplatz inmitten grüner Wiesen
 * mit Bergpanorama in der Sonnenregion Imst. Inhalte 100 % aus der eigenen Quelle
 * (raw/digest) abgeleitet. Bilder belegt vom Platz; Region-/Aktivitätsbilder stammen
 * von der eigenen Website (Sonnenregion-Imst-Sektion). Du-Anrede durchgehend.
 */
const IMG = "/campsites/campingfink";

const campingfink: CampsiteConfig = {
  name: "Campingpark FiNK",
  shortName: "FiNK",
  slug: "campingfink",
  ort: "Imst",
  region: "Tirol",
  brandKind: "Campingpark",
  regionLong: "Sonnenregion Imst · Tirol · Österreich",

  heroVariant: "center",

  claim: "Dein Basislager in der Sonnenregion Imst",
  claimEmphasis: "Sonnenregion Imst",
  emailDetail: "die ruhige Lage inmitten grüner Wiesen mit Bergpanorama",
  intro:
    "Ebene Wiesenstellplätze, Bergpanorama rundum und nur 800 m bis ins Zentrum: Im Campingpark FiNK in der Sonnenregion Imst findest du Ruhe im Grünen — und das zu jeder Jahreszeit.",

  logo: { src: `${IMG}/logo-573ded5cef.png`, alt: "Campingpark FiNK Logo" },

  statement: {
    text: "Frühjahr, Sommer, Herbst oder Winter — bei uns campst du zu jeder Jahreszeit mit Bergblick.",
    emphasis: "zu jeder Jahreszeit",
  },

  pillars: [
    {
      title: "Mitten in der Tiroler Bergwelt",
      text: "Der Platz liegt ruhig in grünen Wiesen, ringsum das Bergpanorama der Sonnenregion Imst.",
      image: { src: `${IMG}/gallery-a4f6940d96.webp`, alt: "Wiesenstellplätze im Abendlicht vor den Bergen der Sonnenregion Imst" },
    },
    {
      title: "Sommer wie Winter geöffnet",
      text: "Frühjahr, Sommer, Herbst oder Winter — erholsame Campingtage zu jeder Jahreszeit.",
      image: { src: `${IMG}/gallery-4d6ab19e0c.webp`, alt: "Wintercamping im Campingpark FiNK vor verschneitem Bergpanorama" },
    },
    {
      title: "Nur 800 m ins Zentrum",
      text: "Zwei Supermärkte, Restaurants und das Zentrum von Imst liegen gleich um die Ecke.",
      image: { src: `${IMG}/accommodation-cf0c0a0ab9.webp`, alt: "Rezeption des Campingpark FiNK mit Blumen und Stellplätzen im Hintergrund" },
    },
  ],

  usps: [
    "5-Sterne-Sanitär",
    "Gratis WLAN",
    "Café-Bar & Aufenthaltsraum",
    "Kinderspielplatz",
    "Ganzjährig geöffnet",
    "800 m ins Zentrum Imst",
  ],

  trust: {
    heading: "Vier Jahreszeiten, ein Platz",
    headingEmphasis: "Vier Jahreszeiten",
    intro:
      "Ruhige Wiesenplätze, gepflegte 5-Sterne-Sanitäranlagen, Café-Bar und Kinderspielplatz — ringsum die Berge der Sonnenregion Imst und das Zentrum nur 800 m entfernt.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/gallery-3fbfcb635a.webp`, alt: "Campingpark FiNK: Wohnwagen auf grüner Wiese vor schneebedecktem Bergpanorama" },
  },

  breather: {
    image: { src: `${IMG}/gallery-1918dfc95e.webp`, alt: "Morgensonne über den Wiesenstellplätzen des Campingpark FiNK" },
    line: "Sonne den ganzen Tag, Schatten unter den Bäumen.",
  },

  camping: {
    heading: "Camping im Herzen Tirols",
    intro:
      "Vom Frühjahr bis in den Winter: ebene Plätze für Wohnwagen, Wohnmobil, Bus und Zelt, dazu Café-Bar, Aufenthaltsraum und alles, was den Campingtag leicht macht.",
    features: [
      {
        title: "Ebene Wiesenstellplätze",
        text: "Gepflegte, ebene Plätze auf der Wiese — für Wohnwagen, Wohnmobil und Campingbus.",
        image: { src: `${IMG}/activity-845c868310.webp`, alt: "Ebene Wiesenstellplätze mit Wohnmobilen im Abendlicht am Campingpark FiNK" },
      },
      {
        title: "Auch fürs Zelt ist Platz",
        text: "Auch fürs Zelt ist Platz: ein ruhiger Fleck im Grünen, ringsum das Tiroler Bergpanorama.",
        image: { src: `${IMG}/accommodation-464c9a651f.webp`, alt: "Zelt mit Vordach auf einer Wiese vor den Bergen bei Imst" },
      },
      {
        title: "Café-Bar mit Kaffee",
        text: "In unserer Café-Bar gibt es Kaffeespezialitäten und kleine Erfrischungen für zwischendurch.",
        image: { src: `${IMG}/gallery-02c5612589.webp`, alt: "Kaffeeservice in der Café-Bar des Campingpark FiNK" },
      },
      {
        title: "Gemütlicher Aufenthaltsraum",
        text: "Der gemütliche Aufenthaltsraum lädt zum Verweilen, wenn es draußen einmal kühler wird.",
        image: { src: `${IMG}/gallery-593b23775e.webp`, alt: "Holzvertäfelter Aufenthaltsraum mit Tischen im Campingpark FiNK" },
      },
      {
        title: "Schattige Plätze unter Birken",
        text: "Hohe Birken spenden Schatten an heißen Tagen, dein Stellplatz liegt mitten im Grünen.",
        image: { src: `${IMG}/gallery-31e7e9566c.webp`, alt: "Wohnwagen-Stellplatz unter schattigen Birken am Campingpark FiNK" },
      },
      {
        title: "Ruhig in grünen Wiesen",
        text: "Weite Wiesen, viel Platz und Ruhe, dazu das Bergpanorama der Sonnenregion immer im Blick.",
        image: { src: `${IMG}/gallery-cf8cc9d31f.webp`, alt: "Weitläufige grüne Wiesen mit Servicegebäude vor den Bergen bei Imst" },
      },
    ],
  },

  kinder: {
    heading: "Raum zum Spielen",
    intro:
      "Spielplatz im Freien, Spielecke und Tischtennis im Aufenthaltsraum — hier sind die Kleinen den ganzen Tag beschäftigt.",
    features: [
      {
        title: "Abenteuerspielplatz",
        text: "Rutsche, Spielhäuschen und Platz zum Toben — der Spielplatz liegt direkt am Servicegebäude.",
        image: { src: `${IMG}/gallery-7a515a88a7.webp`, alt: "Kinderspielplatz mit Rutsche und Spielhaus am Campingpark FiNK" },
      },
      {
        title: "Spielecke & Tischtennis",
        text: "Im Aufenthaltsraum warten Tischtennis und eine Spielecke — ideal für graue Stunden.",
        image: { src: `${IMG}/gallery-0a1adc6936.webp`, alt: "Aufenthaltsraum mit Tischtennisplatte und Spielecke im Campingpark FiNK" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Die Sonnenregion Imst erleben",
    intro:
      "Wandern, Biken und Klettern im Sommer, Skifahren und Rodeln im Winter — und mit der gratis IMST CARD fährst du Bergbahnen und ins Schwimmbad.",
    items: [
      {
        title: "Wandern & Mountainbiken",
        text: "Vom Platz direkt los: markierte Wander- und Bikewege führen rund um Imst ins Tiroler Bergland.",
        image: { src: `${IMG}/activity-0bea5466bf.webp`, alt: "Mountainbiker auf einem Weg über Imst mit Blick ins Inntal" },
      },
      {
        title: "Bergbahnen & Alpine Coaster",
        text: "Mit der IMST CARD gratis auf den Berg — oben warten Aussicht und der Alpine Coaster.",
        image: { src: `${IMG}/activity-3a0401d066.webp`, alt: "Familie auf dem Alpine Coaster der Imster Bergbahnen" },
      },
      {
        title: "Tiroler Brauchtum & Fasnacht",
        text: "Imst lebt seine Kultur — vom berühmten Schemenlaufen bis zu Festen im Jahreskreis.",
        image: { src: `${IMG}/activity-47748ebcd7.webp`, alt: "Maskierte Gruppen bei der traditionellen Imster Fasnacht" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg nach Imst",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A12 Inntalautobahn, Abfahrt Imst. Wichtig: Die Zufahrt Süd ist gesperrt — bitte die Einfahrt Nord über die Langgasse 54 nutzen.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof Imst-Pitztal, von dort sind es nur wenige Minuten mit Bus oder Taxi bis zum Platz.",
      },
      {
        title: "Zentrum & Einkauf",
        text: "Das Zentrum von Imst ist 800 m entfernt; zwei Supermärkte, Restaurants und ein McDonald’s liegen ganz in der Nähe.",
      },
    ],
  },

  galerie: {
    heading: "Vom Sommer bis in den Schnee",
    headingEmphasis: "Schnee",
    intro:
      "Grüne Wiesen, laue Abende und verschneite Berge — ein paar Eindrücke vom Campingpark FiNK durch das ganze Jahr.",
    tag: "Frühjahr bis Winter",
    moreCount: 20,
    images: [
      { src: `${IMG}/hero-5b3feee336.webp`, alt: "Campingpark FiNK: Stellplätze mit Spielplatz vor Bergkulisse" },
      { src: `${IMG}/gallery-8402bd14d9.webp`, alt: "Wohnmobil-Stellplatz mit Bergpanorama im Campingpark FiNK" },
      { src: `${IMG}/gallery-16cf92f9b3.webp`, alt: "Wintercamping mit Schneepanorama im Campingpark FiNK" },
      { src: `${IMG}/gallery-921dde5826.webp`, alt: "Blühender Spielbereich vor dem Servicegebäude des Campingpark FiNK" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz in Imst",
    headingEmphasis: "deinen Platz",
    intro:
      "Wähle Zeitraum und Personen — wir senden dir gerne ein unverbindliches Angebot. Mindestaufenthalt 2 Nächte (Nebensaison) bzw. 5 Nächte (Hauptsaison).",
    pricesArePlaceholder: false,
    priceNote:
      "Stellplatz inkl. 5 kWh Strom, Basis 2 Erwachsene · Kind (3–14) ab € 6,50 · zzgl. Ortstaxe € 3 & Umwelttaxe € 0,50 p. P./Nacht · nur Barzahlung",
    highlight: {
      title: "IMST CARD gratis",
      text: "Bergbahnen, Schwimmbad und Bus inklusive — der Gäste-Freizeitpass kostenlos.",
    },
    categories: [
      { id: "neben", label: "Stellplatz · Nebensaison", perNight: 31, perExtraGuest: 8 },
      { id: "haupt", label: "Stellplatz · Hauptsaison", perNight: 41, perExtraGuest: 10.5 },
    ],
  },

  kontakt: {
    coords: { lat: 47.228294, lng: 10.743025 },
    tel: "+43 5412 66293",
    telHref: "tel:+43541266293",
    mail: "info@campingfink.tirol",
    adresse: "Langgasse 62 · 6460 Imst · Tirol",
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Café-Bar", href: "#camping" },
    ]},
    { label: "Familie", href: "#kinder" },
    { label: "Sonnenregion", href: "#aktivitaeten" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingfink;
