import type { TranslationDictionary } from '../../types'

export const enSections: Pick<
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
    home: 'HOME',
    programs: 'PROGRAMS',
    packages: 'PACKAGES',
    gallery: 'GALLERY',
    blogs: 'BLOGS',
    about: 'ABOUT',
    contact: 'CONTACT',
    selectLanguage: 'Select language',
    viewSelectedTreatments: 'View selected treatments',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    ariaHome: 'Lotus Spa Hurghada Home',
    ariaPrimaryNav: 'Primary navigation',
    ariaLanguageOptions: 'Language options',
    ariaMobileNav: 'Mobile navigation',
  },
  footer: {
    tagline:
      'An oasis of authentic hammam rituals, soothing massage and holistic beauty on the Red Sea coast.',
    theSpaHeading: 'The Spa',
    spaLinks: {
      home: 'Home',
      allServices: 'All Services',
      photoGallery: 'Photo Gallery',
      blogs: 'Blogs',
      faqs: 'FAQs',
    },
    visitBookingHeading: 'Visit & Booking',
    location: 'Hurghada, Red Sea, Egypt',
    dailyHours: 'Open daily: 09:00 - 22:00',
    pickupIncluded: 'Free hotel pickup included',
    copyright: '© 2026 Wellness & Beauty Hurghada. All rights reserved.',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
  },
  hero: {
    badge: 'Relax · Rejuvenate · Rebalance',
    defaultPrimary: 'Your Wellness',
    defaultAccent: 'Our Priority',
    defaultDescription:
      'Experience the perfect blend of relaxation and rejuvenation at Lotus Spa Hurghada.',
    exploreButton: 'Explore Our Programs',
    previousSlide: 'Previous hero slide',
    nextSlide: 'Next hero slide',
    slidePrefix: 'Hero slide',
    highlights: [
      { lineOne: 'Premium Spa', lineTwo: 'Experience' },
      { lineOne: 'Natural & Organic', lineTwo: 'Products' },
      { lineOne: 'Professional', lineTwo: 'Therapists' },
    ],
  },
  packagesSection: {
    badge: 'Our Packages',
    heading: 'Spa Packages & Combos',
    subtitle:
      'Make it a whole afternoon — bundle a hammam, a massage and a beauty program and save versus booking each one alone.',
    empty: 'No spa packages are currently available.',
    bookNow: 'Book Now',
    moreLabel: 'more',
  },
  programsSection: {
    eyebrow: 'GUEST FAVOURITES',
    headingBefore: 'Most loved in',
    headingAccent: 'Hurghada',
    subtitle:
      'The Programs guests book again on their last day. Prices per person, pickup included.',
    viewAll: 'View all programs',
    empty: 'No spa programs are currently available.',
    from: 'FROM',
    minUnit: 'min',
  },
  whyChooseUs: {
    badge: "WHY WE'RE SPECIAL",
    headingBefore: 'Why guests choose',
    headingAccent: 'Wellness Hurghada',
    subtitle: 'Six honest reasons travellers book us instead of the hotel spa.',
    reasons: [
      {
        title: 'One place for spa and beauty',
        description:
          'Hammam, massage, facials, nails and hair under one roof, so a couple or a family can each get what they want in one visit.',
      },
      {
        title: 'Free hotel pickup, on time',
        description:
          'A driver collects you from any hotel inside Hurghada and brings you back. No taxi haggling.',
      },
      {
        title: 'Pay when you arrive, not before',
        description:
          "Reserve online without a card. Pay when you arrive in cash, EUR or EGP, only once you're happy.",
      },
      {
        title: 'Hospital-grade hygiene',
        description:
          'Single-use files and towels, sterilised tools, marble sanitised between guests.',
      },
      {
        title: 'Free cancellation up to 24h',
        description:
          "Plans change on holiday. Cancel or move your slot for free with a day's notice.",
      },
    ],
  },
  gallerySection: {
    badge: 'OUR GALLERY',
    headingBefore: 'A World of',
    headingAccent: 'Relaxation',
    subtitle: 'Step inside our spa and experience a journey of tranquility.',
    cta: 'Explore More Photos',
    tileAlts: [
      'Indoor spa pool and sun loungers',
      'Spa towels, plumeria flower, and candle',
      'Warm wooden sauna room',
      'Botanical vase, candles, and hot stones',
      'Relaxing spa shoulder massage',
    ],
  },
  blogsSection: {
    heading: 'Blogs',
    subtitle:
      'Local tips and wellness guides to help you plan your time in Hurghada.',
    empty: 'No blog articles are currently available.',
    viewMore: 'View more',
    readMore: 'Read More',
  },
  faqSection: {
    badge: 'F A Q',
    headingLine1: 'Questions Guests',
    headingLine2: 'Ask Before Booking',
    subtitle:
      'Pickup, payment, hygiene, languages, kids. The short answers, so you can book with a clear head.',
    cta: 'View All FAQs',
    empty: 'No frequently asked questions are available yet.',
  },
  media: {
    noImage: 'No image added yet.',
  },
}
