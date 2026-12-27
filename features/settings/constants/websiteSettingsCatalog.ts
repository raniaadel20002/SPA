export type WebsiteSettingGroup = 'Contact & WhatsApp' | 'Social Links'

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
  ]
