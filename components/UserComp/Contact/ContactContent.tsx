'use client'

import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { FaCar, FaWhatsapp } from 'react-icons/fa'
import { FiClock, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { toast } from 'sonner'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { useWebsiteSettings } from '@/features/settings'
import { getTranslations } from '@/shared/i18n'

interface ContactContentProps {
  local?: string
}

export function ContactContent({ local = 'en' }: ContactContentProps) {
  const t = getTranslations(local)
  const { getSetting, getVisibleSetting } = useWebsiteSettings()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const contactPhone = getVisibleSetting('contact_phone', '+20 123 4567 890')
  const whatsappNumber = getSetting('whatsapp_number', '+20 123 4567 890')
  const whatsappHoursNote = getVisibleSetting(
    'whatsapp_hours_note',
    t.contactPage.whatsappNote
  )
  const contactEmail = getVisibleSetting(
    'contact_email',
    'info@wellness-hurghada.com'
  )
  const contactSubtitle = getVisibleSetting(
    'contact_subtitle',
    t.contactPage.subtitle
  )
  const spaAddress = getVisibleSetting('spa_address', t.contactPage.spaAddress)
  const spaHours = getVisibleSetting('spa_hours', t.contactPage.spaHours)
  const salonAddress = getVisibleSetting(
    'salon_address',
    t.contactPage.salonAddress
  )
  const salonHours = getVisibleSetting('salon_hours', t.contactPage.salonHours)
  const pickupNote = getVisibleSetting(
    'contact_pickup_note',
    t.contactPage.pickupNote
  )

  const contactDetails = [
    contactPhone && {
      icon: FiPhone,
      label: t.contactPage.phoneLabel,
      value: contactPhone,
      href: `tel:${contactPhone.replace(/\s+/g, '')}`,
    },
    contactEmail && {
      icon: FiMail,
      label: t.contactPage.emailLabel,
      value: contactEmail,
      href: `mailto:${contactEmail}`,
    },
    spaAddress && { icon: FiMapPin, label: t.contactPage.spaLabel, value: spaAddress },
    spaHours && { icon: FiClock, label: t.contactPage.spaHoursLabel, value: spaHours },
    salonAddress && { icon: FiMapPin, label: t.contactPage.salonLabel, value: salonAddress },
    salonHours && { icon: FiClock, label: t.contactPage.salonHoursLabel, value: salonHours },
  ].filter((item): item is Exclude<typeof item, string | null | undefined> => Boolean(item))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim() || !message.trim()) {
      toast.error(t.contactPage.validationError, {
        position: 'top-center',
      })
      return
    }

    const subject = encodeURIComponent(`Wellness Hurghada Inquiry - ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email || 'N/A'}\nPhone/WhatsApp: ${phone || 'N/A'}\n\n${message}`
    )
    const targetEmail = contactEmail || 'info@wellness-hurghada.com'
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`
    toast.success(t.contactPage.openingEmail, {
      position: 'top-center',
    })
  }

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <section
        aria-labelledby="contact-heading"
        className="mx-auto max-w-[1640px] px-5 pt-4 pb-16 sm:px-8 sm:pt-6 sm:pb-20 lg:px-16 lg:pb-24 xl:px-[104px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#267D32] uppercase sm:text-[13px]">
            {t.contactPage.eyebrow}
          </p>
          <h1
            id="contact-heading"
            className="mt-2 font-serif text-[44px] leading-[1.06] font-medium text-[#1A3419] sm:text-[54px] lg:text-[84px]"
          >
            {t.contactPage.headingBefore}{' '}
            <span className="text-[#267D32] italic">
              {t.contactPage.headingAccent}
            </span>
          </h1>
          {contactSubtitle && (
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#1A3419]/75 sm:text-[18px]">
              {contactSubtitle}
            </p>
          )}
        </motion.div>

        <div className="mt-9 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-5">
            {!whatsappNumber.trim().startsWith('#') && (
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-[20px] bg-gradient-to-r from-[#1A3419] to-[#267D32] px-6 py-5 text-white shadow-[0_12px_28px_rgba(26,52,25,0.16)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <FaWhatsapp size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.18em] text-[#E5F2C5] uppercase">
                    {t.contactPage.whatsappLabel}
                  </p>
                  <p className="mt-0.5 text-[21px] leading-tight font-semibold tracking-tight sm:text-[23px]">
                    {whatsappNumber}
                  </p>
                  {whatsappHoursNote && (
                    <p className="mt-0.5 text-[12px] text-[#E5F2C5]">
                      {whatsappHoursNote}
                    </p>
                  )}
                </div>
              </a>
            )}

            {contactDetails.length > 0 && (
              <div className="divide-y divide-[#EEEEEE] rounded-[20px] border border-[#EEEEEE] bg-[#F6F3EC]">
                {contactDetails.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3.5 px-5 py-4"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E5F2C5] text-[#267D32]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#888888] uppercase">
                          {item.label}
                        </p>
                        {'href' in item && item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block text-[13.5px] font-semibold text-[#1A3419] hover:text-[#267D32]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-[13.5px] font-semibold text-[#1A3419]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {pickupNote && (
              <div className="flex items-start gap-3 rounded-[16px] bg-[#E5F2C5] px-5 py-4 text-[#1A3419]">
                <FaCar
                  size={16}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#267D32]"
                />
                <p className="text-[12.5px] leading-[1.5] font-medium">
                  {pickupNote}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-[24px] border border-[#888888]/50 bg-[#F6F3EC] p-6 sm:p-9 lg:col-span-7">
            <h2 className="font-serif text-[30px] leading-[1.15] font-semibold text-[#1A3419] sm:text-[40px]">
              {t.contactPage.formHeading}
            </h2>
            <p className="mt-2 max-w-[500px] text-[13.5px] leading-[1.6] text-[#1A3419] sm:text-[15px]">
              {t.contactPage.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[10.5px] font-bold tracking-[0.14em] text-[#888888] uppercase"
                >
                  {t.contactPage.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t.contactPage.namePlaceholder}
                  required
                  className="mt-2 h-11 w-full rounded-[14px] border border-[#EEEEEE] bg-white px-4 text-[14px] text-[#1A3419] placeholder:text-[#888888] focus:border-[#267D32] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10.5px] font-bold tracking-[0.14em] text-[#888888] uppercase"
                  >
                    {t.contactPage.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t.contactPage.emailPlaceholder}
                    className="mt-2 h-11 w-full rounded-[14px] border border-[#EEEEEE] bg-white px-4 text-[14px] text-[#1A3419] placeholder:text-[#888888] focus:border-[#267D32] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[10.5px] font-bold tracking-[0.14em] text-[#888888] uppercase"
                  >
                    {t.contactPage.phoneLabelInput}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder={t.contactPage.phonePlaceholder}
                    className="mt-2 h-11 w-full rounded-[14px] border border-[#EEEEEE] bg-white px-4 text-[14px] text-[#1A3419] placeholder:text-[#888888] focus:border-[#267D32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10.5px] font-bold tracking-[0.14em] text-[#888888] uppercase"
                >
                  {t.contactPage.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={t.contactPage.messagePlaceholder}
                  required
                  className="mt-2 w-full rounded-[14px] border border-[#EEEEEE] bg-white px-4 py-3 text-[14px] text-[#1A3419] placeholder:text-[#888888] focus:border-[#267D32] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#BDE64A] text-[14px] font-bold text-[#1A3419] transition-colors hover:bg-[#a9d935]"
              >
                <span>{t.contactPage.submitButton}</span>
                <FiSend size={15} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
