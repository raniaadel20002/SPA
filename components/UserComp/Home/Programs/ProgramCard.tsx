'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiClock, FiImage, FiShoppingCart } from 'react-icons/fi'
import { toast } from 'sonner'
import {
  formatBookingTimeDisplay,
  useBookingCartStore,
} from '@/features/bookings'
import type { Program } from '@/features/programs'
import { resolveProgramIconSrc } from '@/shared/constants/programIcons'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { subtleCardHoverTap } from '@/shared/utils/motion'
import { toSlug } from '@/shared/utils/slug'

interface ProgramCardProps {
  program: Program
  local: string
  fallbackImageIndex?: number
}

function formatCurrency(currencyName?: string): string {
  const trimmed = currencyName?.trim()
  if (!trimmed) return '€'
  if (trimmed.toUpperCase() === 'EUR') return '€'
  return trimmed
}

function formatDuration(durationMinutes?: string, timeFrom?: string): string {
  const minutes = durationMinutes?.trim()
  if (minutes) {
    return /min/i.test(minutes) ? minutes : `${minutes} min`
  }
  return timeFrom?.trim() || '60 min'
}

export function ProgramCard({ program, local }: ProgramCardProps) {
  const t = getTranslations(local)
  const addItemToCart = useBookingCartStore((state) => state.addItem)
  const primaryImage =
    program.images?.find((img) => img.isPrimary)?.imageUrl ||
    program.images?.[0]?.imageUrl
  const resolvedImage = resolveMediaUrl(primaryImage)
  const [imageFailed, setImageFailed] = useState(false)
  const imageSrc = resolvedImage && !imageFailed ? resolvedImage : null
  const isRemoteImage = Boolean(imageSrc && /^https?:\/\//i.test(imageSrc))

  const resolvedIcon = resolveProgramIconSrc(program.icon)
  const [iconFailed, setIconFailed] = useState(false)
  const iconSrc = resolvedIcon && !iconFailed ? resolvedIcon : null

  const currency = formatCurrency(program.currencyName)
  const durationLabel = formatDuration(
    program.durationValueMinutes,
    program.timeFrom
  )
  const ratingText = Number.isFinite(program.averageRating)
    ? program.averageRating.toFixed(1)
    : '0.0'

  const handleAddToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    addItemToCart({
      kind: 'program',
      entityId: program.id,
      title: program.name,
      categoryLabel: program.categoryName,
      imageUrl: primaryImage,
      unitPrice: program.price,
      currency,
      totalPersons: 1,
      selectedTime: formatBookingTimeDisplay(program.timeFrom) || undefined,
    })
    toast.success(`${program.name} ${t.bookingSidebar.addedToCartSuffix}`, {
      position: 'top-center',
    })
  }

  return (
    <motion.div
      {...subtleCardHoverTap}
      className="flex w-full max-w-[410px]"
    >
      <Link
        href={`/${local}/programs/${toSlug(program.name)}`}
        className="group flex h-auto w-full flex-col overflow-hidden rounded-[22px] border border-[#DBD0BF] bg-[linear-gradient(180deg,#F4E9DB_0%,#F8EEE4_100%)]"
      >
        <div className="relative h-[288px] w-full overflow-hidden bg-[#1A3419]">
          {imageSrc ? (
            <>
              <Image
                src={imageSrc}
                alt={program.name}
                fill
                unoptimized={isRemoteImage}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 382px"
                onError={() => setImageFailed(true)}
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-transparent"
              />
            </>
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-end gap-1.5 bg-[linear-gradient(160deg,#234221_0%,#142914_100%)] pb-10 text-white/45"
            >
              <FiImage size={26} />
              <span className="text-xs font-medium">{t.media.noImage}</span>
            </div>
          )}
          <div className="relative z-10 py-[36px] px-[18px]">
            <h3 className="font-serif text-[27px] leading-[1.15] font-bold text-white sm:text-[35px]">
              {program.name}
            </h3>
            {program.description && (
              <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.45] text-white">
                {program.description}
              </p>
            )}
          </div>
        </div>

        <div className="relative flex flex-1 flex-col bg-[#F8EEE4] px-[20px]">
          <div className="-mt-[25px]">
            <span className="relative z-10 flex h-[50px] w-full items-center justify-center gap-2.5 rounded-full border-[1.6px] border-[#EFEBD2CF] bg-gradient-to-b from-[#267D32] to-[#1A3419] text-[14px] font-extrabold tracking-[0.08em] text-white uppercase shadow-[0px_4px_8px_0px_#332A1933] transition-opacity group-hover:opacity-95">
              <Image
                src="/home/programs/Calendar icon.svg"
                alt=""
                width={18}
                height={18}
                className="h-[23px] w-[23px] shrink-0"
              />
              <span>{t.blogDetails.bookNow}</span>
            </span>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-2.5 flex h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D9CDBD] bg-[linear-gradient(180deg,#FBF4EA_0%,#F0E5D8_100%)] text-[14px] font-bold tracking-[0.08em] text-[#1A3419] uppercase shadow-[0px_3px_7px_0px_#1A341933] transition-colors"
            >
              <FiShoppingCart size={18} strokeWidth={1.7} aria-hidden="true" />
              <span>{t.bookingSidebar.addToCart}</span>
            </button>
          </div>

          <div className="px-[12px] py-[18px]">
            <div className="flex items-center justify-between text-[13px] font-medium text-[#1A3419] py-3">
              <div className="flex items-center gap-1.5">
                <Image
                  src="/home/programs/fav-star.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="h-[23px] w-[23px] shrink-0"
                />
                <span className="text-[15px] font-semibold">
                  {ratingText} ({program.totalReviews})
                </span>
                <Image
                  src="/home/programs/Rating divider.svg"
                  alt=""
                  width={18}
                  height={15}
                  aria-hidden="true"
                  className="h-[15px] w-auto"
                />
              </div>

              <div className="flex items-center gap-1.5 text-[#1A3419] font-semibold text-[15px]">
                <FiClock size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>{durationLabel}</span>
              </div>
            </div>

            {(program.categoryName || iconSrc) && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A3419]/25 bg-white/40 px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] text-[#1A3419] uppercase">
                {iconSrc && (
                  <Image
                    src={iconSrc}
                    alt=""
                    width={15}
                    height={15}
                    unoptimized={/^https?:\/\//i.test(iconSrc)}
                    onError={() => setIconFailed(true)}
                    className="h-[15px] w-[15px] shrink-0 object-contain"
                  />
                )}
                {program.categoryName && <span>{program.categoryName}</span>}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
