import type { TranslationDictionary } from '../../types'

export const deSections: Pick<
  TranslationDictionary,
  | 'nav'
  | 'footer'
  | 'hero'
  | 'packagesSection'
  | 'programsSection'
  | 'whyChooseUs'
  | 'gallerySection'
  | 'blogsSection'
  | 'faqSection'
  | 'media'
> = {
  nav: {
    home: 'STARTSEITE',
    programs: 'PROGRAMME',
    packages: 'PAKETE',
    gallery: 'GALERIE',
    blogs: 'BLOGS',
    about: 'ÜBER UNS',
    contact: 'KONTAKT',
    selectLanguage: 'Sprache auswählen',
    viewSelectedTreatments: 'Ausgewählte Behandlungen ansehen',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    ariaHome: 'Lotus Spa Hurghada Startseite',
    ariaPrimaryNav: 'Hauptnavigation',
    ariaLanguageOptions: 'Sprachoptionen',
    ariaMobileNav: 'Mobile Navigation',
  },
  footer: {
    tagline:
      'Eine Oase authentischer Hammam-Rituale, wohltuender Massagen und ganzheitlicher Schönheit an der Küste des Roten Meeres.',
    theSpaHeading: 'Das Spa',
    spaLinks: {
      home: 'Startseite',
      allServices: 'Alle Leistungen',
      photoGallery: 'Fotogalerie',
      blogs: 'Blogs',
      faqs: 'Häufige Fragen',
    },
    visitBookingHeading: 'Besuch & Buchung',
    location: 'Hurghada, Rotes Meer, Ägypten',
    dailyHours: 'Täglich geöffnet: 09:00 - 22:00',
    pickupIncluded: 'Kostenlose Hotelabholung inklusive',
    copyright: '© 2026 Wellness & Beauty Hurghada. Alle Rechte vorbehalten.',
    privacyPolicy: 'Datenschutzrichtlinie',
    termsOfService: 'Nutzungsbedingungen',
  },
  hero: {
    badge: 'Entspannen · Erneuern · Ausgleichen',
    defaultPrimary: 'Ihr Wohlbefinden',
    defaultAccent: 'Unsere Priorität',
    defaultDescription:
      'Erleben Sie die perfekte Verbindung aus Entspannung und Regeneration im Lotus Spa Hurghada.',
    exploreButton: 'Programme entdecken',
    previousSlide: 'Vorheriges Hero-Bild',
    nextSlide: 'Nächstes Hero-Bild',
    slidePrefix: 'Hero-Bild',
    highlights: [
      { lineOne: 'Premium Spa', lineTwo: 'Erlebnis' },
      { lineOne: 'Natürliche & Bio-', lineTwo: 'Produkte' },
      { lineOne: 'Professionelle', lineTwo: 'Therapeuten' },
    ],
  },
  packagesSection: {
    badge: 'Unsere Pakete',
    heading: 'Spa-Pakete & Kombis',
    subtitle:
      'Gönnen Sie sich einen ganzen Nachmittag — kombinieren Sie Hammam, Massage und Schönheitsprogramm und sparen Sie gegenüber Einzelbuchungen.',
    empty: 'Derzeit sind keine Spa-Pakete verfügbar.',
    bookNow: 'Jetzt buchen',
    moreLabel: 'mehr',
  },
  programsSection: {
    eyebrow: 'GÄSTE-FAVORITEN',
    headingBefore: 'Am beliebtesten in',
    headingAccent: 'Hurghada',
    subtitle:
      'Die Programme, die unsere Gäste am letzten Urlaubstag gerne noch einmal buchen. Preise pro Person inklusive Abholung.',
    viewAll: 'Alle Programme ansehen',
    empty: 'Derzeit sind keine Spa-Programme verfügbar.',
    from: 'AB',
    minUnit: 'Min.',
  },
  whyChooseUs: {
    badge: 'WAS UNS AUSZEICHNET',
    headingBefore: 'Warum Gäste wählen',
    headingAccent: 'Wellness Hurghada',
    subtitle:
      'Gute Gründe, warum Reisende uns statt dem Hotel-Spa buchen.',
    reasons: [
      {
        title: 'Spa und Beauty unter einem Dach',
        description:
          'Hammam, Massage, Gesichtsbehandlungen, Nägel und Haare an einem Ort, ideal für Paare und Familien.',
      },
      {
        title: 'Kostenlose, pünktliche Hotelabholung',
        description:
          'Ein Fahrer holt Sie von jedem Hotel in Hurghada ab und bringt Sie sicher zurück. Kein Feilschen mit Taxis.',
      },
      {
        title: 'Zahlung erst bei Ankunft',
        description:
          'Online ohne Kreditkarte reservieren. Bezahlen Sie bar in EUR oder EGP erst vor Ort.',
      },
      {
        title: 'Klinische Hygiene',
        description:
          'Einwegfeilen und frische Handtücher, sterilisierte Instrumente und desinfizierte Marmorflächen nach jedem Gast.',
      },
      {
        title: 'Kostenlose Stornierung bis 24 Std.',
        description:
          'Urlaubspläne ändern sich. Verschieben oder stornieren Sie Ihren Termin kostenlos bis 24 Stunden vorher.',
      },
    ],
  },
  gallerySection: {
    badge: 'UNSERE GALERIE',
    headingBefore: 'Eine Welt der',
    headingAccent: 'Entspannung',
    subtitle: 'Werfen Sie einen Blick in unser Spa und erleben Sie Ruhe pur.',
    cta: 'Weitere Fotos entdecken',
    tileAlts: [
      'Innenpool und Sonnenliegen im Spa',
      'Handtücher, Frangipani-Blüte und Kerze',
      'Warme Holzsauna',
      'Botanische Vase, Kerzen und heiße Steine',
      'Entspannende Schultermassage im Spa',
    ],
  },
  blogsSection: {
    heading: 'Blogs',
    subtitle:
      'Lokale Tipps und Wellness-Guides für Ihren Aufenthalt in Hurghada.',
    empty: 'Derzeit sind keine Blogartikel verfügbar.',
    viewMore: 'Mehr ansehen',
    readMore: 'Mehr lesen',
  },
  faqSection: {
    badge: 'F A Q',
    headingLine1: 'Häufige Fragen',
    headingLine2: 'vor der Buchung',
    subtitle:
      'Abholung, Bezahlung, Hygiene, Sprachen, Kinder. Kurze Antworten für eine entspannte Buchung.',
    cta: 'Alle FAQs ansehen',
    empty: 'Derzeit sind noch keine häufig gestellten Fragen verfügbar.',
  },
  media: {
    noImage: 'Noch kein Bild hinzugefügt.',
  },
}
