export type WebsiteSettingGroup =
  | 'Contact & WhatsApp'
  | 'Locations & Hours'
  | 'Social Links'
  | 'Footer & Brand'
  | 'About Page'
  | 'Home - Why Choose Us'

export interface WebsiteSettingDefinition {
  key: string
  label: string
  group: WebsiteSettingGroup
  defaultValue: string
  multiline?: boolean
  description: string
}

export const WEBSITE_SETTINGS_CATALOG: ReadonlyArray<WebsiteSettingDefinition> =
  [
    {
      key: 'contact_phone',
      label: 'Primary Phone Number',
      group: 'Contact & WhatsApp',
      defaultValue: '+20 123 4567 890',
      description: 'Displayed on the Contact page and Footer.',
    },
    {
      key: 'whatsapp_number',
      label: 'WhatsApp Number',
      group: 'Contact & WhatsApp',
      defaultValue: '+20 123 4567 890',
      description: 'Used for the WhatsApp card and wa.me booking link.',
    },
    {
      key: 'floating_whatsapp',
      label: 'Floating WhatsApp Number',
      group: 'Contact & WhatsApp',
      defaultValue: '+20 123 4567 890',
      description:
        'Phone number for the floating WhatsApp button on the website.',
    },
    {
      key: 'whatsapp_hours_note',
      label: 'WhatsApp Availability Note',
      group: 'Contact & WhatsApp',
      defaultValue: 'Replies in minutes, every day 10:00 to 22:00',
      description: 'Shown inside the WhatsApp banner on the Contact page.',
    },
    {
      key: 'contact_email',
      label: 'Contact Page Email',
      group: 'Contact & WhatsApp',
      defaultValue: 'info@wellness-hurghada.com',
      description: 'Displayed on the Contact page and used for mailto form.',
    },
    {
      key: 'footer_email',
      label: 'Footer Email',
      group: 'Contact & WhatsApp',
      defaultValue: 'hello@wellness-hurghada.com',
      description: 'Displayed in the Footer Visit & Booking column.',
    },
    {
      key: 'contact_subtitle',
      label: 'Contact Page Subtitle',
      group: 'Contact & WhatsApp',
      defaultValue:
        'We answer on WhatsApp within minutes, every day 10:00 to 22:00.',
      multiline: true,
      description: 'Intro text below the Contact us heading.',
    },
    {
      key: 'contact_pickup_note',
      label: 'Contact Pickup Notice',
      group: 'Contact & WhatsApp',
      defaultValue:
        'You do not need the address: every booking includes free pickup from any hotel inside Hurghada.',
      multiline: true,
      description: 'Green notice box on the Contact page.',
    },
    {
      key: 'spa_address',
      label: 'Spa & Hammam Address',
      group: 'Locations & Hours',
      defaultValue: 'Mubarak 2, central Hurghada',
      description: 'Spa & Hammam location on the Contact page.',
    },
    {
      key: 'spa_hours',
      label: 'Spa & Hammam Hours',
      group: 'Locations & Hours',
      defaultValue: 'Every day 10:00 to 18:00',
      description: 'Spa opening hours on the Contact page.',
    },
    {
      key: 'salon_address',
      label: 'Beauty Salon Address',
      group: 'Locations & Hours',
      defaultValue: 'Panorama Mall, sea-view floor, Hurghada',
      description: 'Beauty Salon location on the Contact page.',
    },
    {
      key: 'salon_hours',
      label: 'Beauty Salon Hours',
      group: 'Locations & Hours',
      defaultValue: 'Every day 10:00 to 22:00, last appointment 21:00',
      description: 'Beauty Salon opening hours on the Contact page.',
    },
    {
      key: 'footer_location',
      label: 'Footer Location',
      group: 'Locations & Hours',
      defaultValue: 'Hurghada, Red Sea, Egypt',
      description: 'Location line in the Footer Visit & Booking column.',
    },
    {
      key: 'footer_hours',
      label: 'Footer Daily Hours',
      group: 'Locations & Hours',
      defaultValue: 'Open daily: 09:00 – 22:00',
      description: 'Opening hours line in the Footer.',
    },
    {
      key: 'footer_pickup_note',
      label: 'Footer Pickup Note',
      group: 'Locations & Hours',
      defaultValue: 'Free hotel pickup included',
      description: 'Hotel pickup line in the Footer.',
    },
    {
      key: 'social_instagram',
      label: 'Instagram URL',
      group: 'Social Links',
      defaultValue: 'https://instagram.com',
      description: 'Instagram icon link in the Footer.',
    },
    {
      key: 'social_facebook',
      label: 'Facebook URL',
      group: 'Social Links',
      defaultValue: 'https://facebook.com',
      description: 'Facebook icon link in the Footer.',
    },
    {
      key: 'social_whatsapp',
      label: 'WhatsApp URL',
      group: 'Social Links',
      defaultValue: 'https://whatsapp.com',
      description: 'WhatsApp icon link in the Footer.',
    },
    {
      key: 'social_youtube',
      label: 'YouTube URL',
      group: 'Social Links',
      defaultValue: 'https://youtube.com',
      description: 'YouTube icon link in the Footer.',
    },
    {
      key: 'site_tagline',
      label: 'Footer Brand Tagline',
      group: 'Footer & Brand',
      defaultValue:
        'An oasis of authentic hammam rituals, soothing massage and holistic beauty on the Red Sea coast.',
      multiline: true,
      description: 'Description below the logo in the Footer.',
    },
    {
      key: 'footer_copyright',
      label: 'Footer Copyright Text',
      group: 'Footer & Brand',
      defaultValue: '© 2026 Wellness & Beauty Hurghada. All rights reserved.',
      description: 'Bottom copyright text in the Footer.',
    },
    {
      key: 'about_eyebrow',
      label: 'About Eyebrow Label',
      group: 'About Page',
      defaultValue: 'OUR STORY',
      description: 'Small uppercase label above the About page heading.',
    },
    {
      key: 'about_subtitle',
      label: 'About Page Subtitle',
      group: 'About Page',
      defaultValue:
        'Real rituals, real hygiene, real people. A calm place in the middle of a busy holiday.',
      multiline: true,
      description: 'Intro paragraph below the About page heading.',
    },
    {
      key: 'about_story_p1',
      label: 'About Story Paragraph 1',
      group: 'About Page',
      defaultValue:
        'Wellness-Hurghada was built by therapists and beauticians who trained in Istanbul, Marrakech and Cairo and wanted one thing: a place in Hurghada where the hammam is real, the tools are sterile, and nobody is rushed. Spa and beauty salon under one roof, so a couple or a family can each get what they came for in a single visit.',
      multiline: true,
      description: 'First story paragraph on the About page.',
    },
    {
      key: 'about_story_p2',
      label: 'About Story Paragraph 2',
      group: 'About Page',
      defaultValue:
        'We are a few minutes from Mubarak 2 in central Hurghada, but you never need the address. A driver collects you from your hotel, brings you to us, and takes you back. You reserve without a card and pay when you arrive, because you should only pay for something you loved.',
      multiline: true,
      description: 'Second story paragraph on the About page.',
    },
    {
      key: 'about_team_text',
      label: 'About Team Banner Text',
      group: 'About Page',
      defaultValue:
        'Twelve therapists and beauticians, a driver who is always early, and a front desk that answers WhatsApp within minutes from 10:00 to 22:00.',
      multiline: true,
      description: 'Quote inside the dark green team banner on the About page.',
    },
    {
      key: 'why_badge',
      label: 'Why Choose Us Badge',
      group: 'Home - Why Choose Us',
      defaultValue: "WHY WE'RE SPECIAL",
      description: 'Badge above the Why Choose Us heading on the Home page.',
    },
    {
      key: 'why_subtitle',
      label: 'Why Choose Us Subtitle',
      group: 'Home - Why Choose Us',
      defaultValue:
        'Six honest reasons travellers book us instead of the hotel spa.',
      multiline: true,
      description: 'Subtitle below the Why Choose Us heading on the Home page.',
    },
  ]
