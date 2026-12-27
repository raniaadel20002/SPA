import type { TranslationDictionary } from '../../types'

export const frSections: Pick<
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
    home: 'ACCUEIL',
    programs: 'PROGRAMMES',
    packages: 'FORFAITS',
    gallery: 'GALERIE',
    blogs: 'BLOGS',
    about: 'À PROPOS',
    contact: 'CONTACT',
    selectLanguage: 'Choisir la langue',
    viewSelectedTreatments: 'Voir les soins sélectionnés',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    ariaHome: 'Accueil Lotus Spa Hurghada',
    ariaPrimaryNav: 'Navigation principale',
    ariaLanguageOptions: 'Options de langue',
    ariaMobileNav: 'Navigation mobile',
  },
  footer: {
    tagline:
      'Une oasis de rituels de hammam authentiques, de massages apaisants et de beauté holistique sur la côte de la mer Rouge.',
    theSpaHeading: 'Le Spa',
    spaLinks: {
      home: 'Accueil',
      allServices: 'Tous les Services',
      photoGallery: 'Galerie Photos',
      blogs: 'Blogs',
      faqs: 'FAQs',
    },
    visitBookingHeading: 'Visite & Réservation',
    location: 'Hurghada, Mer Rouge, Égypte',
    dailyHours: 'Ouvert tous les jours : 09:00 - 22:00',
    pickupIncluded: 'Transfert hôtel gratuit inclus',
    copyright: '© 2026 Wellness & Beauty Hurghada. Tous droits réservés.',
    privacyPolicy: 'Politique de confidentialité',
    termsOfService: "Conditions d'utilisation",
  },
  hero: {
    badge: 'Détente · Régénération · Équilibre',
    defaultPrimary: 'Votre Bien-être',
    defaultAccent: 'Notre Priorité',
    defaultDescription:
      'Vivez une alliance parfaite entre détente et régénération au Lotus Spa Hurghada.',
    exploreButton: 'Découvrir nos programmes',
    previousSlide: 'Image précédente',
    nextSlide: 'Image suivante',
    slidePrefix: 'Diapositive',
    highlights: [
      { lineOne: 'Expérience Spa', lineTwo: 'Premium' },
      { lineOne: 'Produits Naturels', lineTwo: '& Bio' },
      { lineOne: 'Thérapeutes', lineTwo: 'Professionnels' },
    ],
  },
  packagesSection: {
    badge: 'Nos Forfaits',
    heading: 'Forfaits & Formules Spa',
    subtitle:
      'Offrez-vous un après-midi complet — associez un hammam, un massage et un soin beauté tout en économisant.',
    empty: 'Aucun forfait spa disponible pour le moment.',
    bookNow: 'Réserver',
    moreLabel: 'de plus',
  },
  programsSection: {
    eyebrow: 'FAVORIS DES CLIENTS',
    headingBefore: 'Les plus appréciés à',
    headingAccent: 'Hurghada',
    subtitle:
      'Les soins que nos clients réservent à nouveau avant leur départ. Prix par personne, transfert inclus.',
    viewAll: 'Voir tous les programmes',
    empty: 'Aucun programme spa disponible pour le moment.',
    from: 'À PARTIR DE',
    minUnit: 'min',
  },
  whyChooseUs: {
    badge: 'POURQUOI NOUS CHOISIR',
    headingBefore: 'Pourquoi choisir',
    headingAccent: 'Wellness Hurghada',
    subtitle:
      'Des raisons simples pour lesquelles les voyageurs nous choisissent plutôt que le spa de leur hôtel.',
    reasons: [
      {
        title: 'Spa et beauté sous un même toit',
        description:
          'Hammam, massage, soins du visage, ongles et coiffure réunis en un seul lieu pour les couples et les familles.',
      },
      {
        title: 'Transfert hôtel gratuit et ponctuel',
        description:
          'Un chauffeur vous prend en charge depuis votre hôtel à Hurghada et vous ramène après votre séance.',
      },
      {
        title: 'Payez sur place, jamais avant',
        description:
          'Réservez en ligne sans carte bancaire et réglez en espèces (EUR ou EGP) une fois sur place.',
      },
      {
        title: 'Hygiène irréprochable',
        description:
          'Limes et serviettes à usage unique, outils stérilisés et marbre désinfecté entre chaque client.',
      },
      {
        title: "Annulation gratuite jusqu'à 24h",
        description:
          'Vos plans changent pendant les vacances ? Modifiez ou annulez sans frais 24 heures à l’avance.',
      },
    ],
  },
  gallerySection: {
    badge: 'NOTRE GALERIE',
    headingBefore: 'Un Univers de',
    headingAccent: 'Détente',
    subtitle:
      'Découvrez notre spa en images et laissez-vous porter par la sérénité.',
    cta: 'Voir plus de photos',
    tileAlts: [
      'Piscine intérieure du spa et transats',
      'Serviettes de spa, fleur de frangipanier et bougie',
      'Sauna en bois chaleureux',
      'Vase botanique, bougies et pierres chaudes',
      'Massage apaisant des épaules au spa',
    ],
  },
  blogsSection: {
    heading: 'Blogs',
    subtitle:
      'Conseils locaux et guides bien-être pour organiser votre séjour à Hurghada.',
    empty: 'Aucun article de blog disponible pour le moment.',
    viewMore: 'Voir plus',
    readMore: 'Lire la suite',
  },
  faqSection: {
    badge: 'F A Q',
    headingLine1: 'Questions fréquentes',
    headingLine2: 'avant de réserver',
    subtitle:
      'Transfert, paiement, hygiène, langues, enfants. Des réponses claires pour réserver en toute sérénité.',
    cta: 'Voir toutes les FAQs',
    empty: 'Aucune question fréquente disponible pour le moment.',
  },
  media: {
    noImage: 'Aucune image ajoutée pour le moment.',
  },
}
