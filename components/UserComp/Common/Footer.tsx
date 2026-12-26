'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa'
import { useWebsiteSettings } from '@/features/settings'
import { getTranslations } from '@/shared/i18n'
import { fadeUpVariants, MOTION_VIEWPORT } from '@/shared/utils/motion'

interface FooterProps {
  local?: string
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: FaInstagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: FaFacebookF },
  { label: 'WhatsApp', href: 'https://whatsapp.com', icon: FaWhatsapp },
  { label: 'YouTube', href: 'https://youtube.com', icon: FaYoutube },
] as const

export function Footer({ local = 'en' }: FooterProps) {
  const t = getTranslations(local)
  const { getVisibleSetting } = useWebsiteSettings()
  const buildHref = (segment: string) => `/${local}${segment}`

  const spaLinks = [
    { label: t.footer.spaLinks.home, segment: '' },
    { label: t.footer.spaLinks.allServices, segment: '/programs' },
    { label: t.footer.spaLinks.photoGallery, segment: '/gallery' },
    { label: t.footer.spaLinks.blogs, segment: '/blogs' }
  ] as const

  const tagline = getVisibleSetting('site_tagline', t.footer.tagline)
  const location = getVisibleSetting('footer_location', t.footer.location)
  const email = getVisibleSetting('footer_email', 'hello@wellness-hurghada.com')
  const phone = getVisibleSetting('contact_phone', '+20 123 456 7890')
  const dailyHours = getVisibleSetting('footer_hours', t.footer.dailyHours)
  const pickupNote = getVisibleSetting('footer_pickup_note', t.footer.pickupIncluded)
  const copyright = getVisibleSetting('footer_copyright', t.footer.copyright)

  const socialLinks = [
    {
      label: 'Instagram',
      href: getVisibleSetting('social_instagram', SOCIAL_LINKS[0].href),
      icon: FaInstagram,
    },
    {
      label: 'Facebook',
      href: getVisibleSetting('social_facebook', SOCIAL_LINKS[1].href),
      icon: FaFacebookF,
    },
    {
      label: 'WhatsApp',
      href: getVisibleSetting('social_whatsapp', SOCIAL_LINKS[2].href),
      icon: FaWhatsapp,
    },
    {
      label: 'YouTube',
      href: getVisibleSetting('social_youtube', SOCIAL_LINKS[3].href),
      icon: FaYoutube,
    },
  ].filter(
    (item): item is { label: string; href: string; icon: typeof FaInstagram } =>
      Boolean(item.href)
  )

  const hasVisitBookingItems = Boolean(
    location || email || phone || dailyHours || pickupNote
  )

  return (
    <footer className="relative w-full overflow-hidden bg-[#1A3419] text-white">
      <div className="pointer-events-none absolute top-10 right-0 hidden h-[350px] w-[58%] overflow-hidden lg:block">
        <Image
          src="/home/footer/pic.png"
          alt=""
          fill
          sizes="58vw"
          className="object-cover object-right opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#1A3419_0%,rgba(26,52,25,0.72)_22%,transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A3419] via-transparent to-transparent"
        />
      </div>

      <Image
        src="/home/footer/footer-wave.svg"
        alt=""
        width={1440}
        height={129}
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mt-px block h-auto w-full select-none"
      />

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={MOTION_VIEWPORT}
        className="relative z-20 mx-auto max-w-[1640px] px-5 pt-10 pb-8 sm:px-8 lg:px-16 lg:pt-14 xl:px-[104px]"
      >
        <div className="max-w-[390px]">
          <Link
            href={buildHref('')}
            aria-label="Lotus Spa Hurghada Home"
            className="inline-block transition-opacity hover:opacity-90"
          >
            <Image
              src="/home/footer/logo.svg"
              alt="Lotus Spa Hurghada"
              width={182}
              height={102}
              className="h-16 w-auto sm:h-[100px]"
            />
          </Link>

          {tagline && (
            <p className="mt-4 text-[16px] leading-[1.6] text-white sm:text-[16px]">
              {tagline}
            </p>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-[23px] leading-none font-bold text-[#BDE64A]">
              {t.footer.theSpaHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white">
              {spaLinks.map((item) => (
                <li key={item.segment || 'home'}>
                  <Link
                    href={buildHref(item.segment)}
                    className="transition-colors hover:text-[#BDE64A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {hasVisitBookingItems && (
            <div className="lg:col-span-4">
              <h3 className="font-serif text-[23px] leading-none font-bold text-[#BDE64A]">
                {t.footer.visitBookingHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white">
                {location && <li>{location}</li>}
                {email && (
                  <li>
                    <a
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-[#BDE64A]"
                    >
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-[#BDE64A]"
                    >
                      {phone}
                    </a>
                  </li>
                )}
                {dailyHours && <li>{dailyHours}</li>}
                {pickupNote && <li>{pickupNote}</li>}
              </ul>
            </div>
          )}

          {socialLinks.length > 0 && (
            <div className="flex items-start gap-3 lg:col-span-4 lg:justify-end">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/90 transition-colors hover:border-[#BDE64A] hover:bg-[#BDE64A]/15 hover:text-[#BDE64A]"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-[#BDE64A]/35 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-[11.5px] text-white sm:flex-row">
            {copyright ? <p>{copyright}</p> : <span />}

            <Image
              src="/home/hero/Lotus icon.svg"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 brightness-0 invert"
            />

            {/* <div className="flex items-center gap-6">
              <Link
                href={buildHref('/about')}
                className="transition-colors hover:text-[#BDE64A]"
              >
                {t.footer.privacyPolicy}
              </Link>
              <Link
                href={buildHref('/about')}
                className="transition-colors hover:text-[#BDE64A]"
              >
                {t.footer.termsOfService}
              </Link>
            </div> */}
            <div className="flex items-center gap-1">
              <span>Powered By</span>
              <a
                href="https://tech-gear.net/"
                target="_blank"
                rel="noopener noreferrer"
                className=" transition-colors font-extrabold hover:text-[#BDE64A]"
              >
                Tech Gear Solutions
              </a>
              <span>© 2026 All Rights Reserved</span>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
