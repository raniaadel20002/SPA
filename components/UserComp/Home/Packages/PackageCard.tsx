'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight, FiImage } from 'react-icons/fi'
import type { Package } from '@/features/packages'
import { resolveProgramIconSrc } from '@/shared/constants/programIcons'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { subtleCardHoverTap } from '@/shared/utils/motion'
import { toSlug } from '@/shared/utils/slug'

interface PackageCardProps {
  pkg: Package
  local: string
  onClickCapture?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

function formatCurrency(currencyName?: string): string {
  const trimmed = currencyName?.trim()
  if (!trimmed) return '€'
  if (trimmed.toUpperCase() === 'EUR') return '€'
  return trimmed
}

function ProgramBadge({
  iconSrc,
  onError,
}: {
  iconSrc: string
  onError: () => void
}) {
  const isRemote = /^https?:\/\//i.test(iconSrc)

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5F2C5]">
      <Image
        src={iconSrc}
        alt=""
        width={22}
        height={22}
        unoptimized={isRemote}
        onError={onError}
        className="h-[22px] w-[22px] object-contain"
      />
    </div>
  )
}

export function PackageCard({ pkg, local, onClickCapture }: PackageCardProps) {
  const t = getTranslations(local)
  const rawImage =
    pkg.primaryImage ||
    pkg.images?.find((img) => img.isPrimary)?.imageUrl ||
    pkg.images?.[0]?.imageUrl
  const resolvedImage = resolveMediaUrl(rawImage)
  const [imageFailed, setImageFailed] = useState(false)
  const imageSrc = resolvedImage && !imageFailed ? resolvedImage : null
  const isRemoteImage = Boolean(imageSrc && /^https?:\/\//i.test(imageSrc))

  const [failedProgramIds, setFailedProgramIds] = useState<
    Record<number, true>
  >({})

  const currency = formatCurrency(pkg.currencyName)
  const hasDiscount = pkg.price > pkg.priceAfterDiscount
  const displayPrice =
    pkg.priceAfterDiscount > 0 ? pkg.priceAfterDiscount : pkg.price
  const visibleProgramIcons = (pkg.programs ?? [])
    .map((program) => {
      const iconSrc = resolveProgramIconSrc(program.icon)
      if (!iconSrc || failedProgramIds[program.id]) return null
      return { id: program.id, iconSrc }
    })
    .filter((entry): entry is { id: number; iconSrc: string } => entry !== null)

  return (
    <motion.div
      {...subtleCardHoverTap}
      className="flex shrink-0"
    >
      <Link
        href={`/${local}/packages/${toSlug(pkg.name)}`}
        draggable={false}
        onClickCapture={onClickCapture}
        className="group flex h-auto w-[310px] shrink-0 select-none flex-col overflow-hidden rounded-[24px] border border-[#1A3419]/15 bg-[#F6F3EC] shadow-[0px_10px_20px_0px_#123E121B] sm:w-[350px] lg:w-[384px]"
      >
        <div className="relative h-[210px] w-full overflow-hidden bg-[#E5F2C5]/40 lg:h-[232px]">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={pkg.name}
              fill
              draggable={false}
              unoptimized={isRemoteImage}
              sizes="(max-width: 640px) 310px, (max-width: 1024px) 350px, 382px"
              onError={() => setImageFailed(true)}
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#1A3419]/50">
              <FiImage size={28} aria-hidden="true" />
              <span className="text-xs font-medium">{t.media.noImage}</span>
            </div>
          )}
          <Image
            src="/home/Packages/Vector.svg"
            alt=""
            width={382}
            height={16}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px block h-auto w-full select-none"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-5 px-6 pt-3 pb-6">
          <div>
            <h3 className="text-center font-serif text-[20px] leading-[1.15] font-semibold text-[#1A3419] sm:text-[30px]">
              {pkg.name}
            </h3>
            {pkg.description && (
              <p className="mt-2 text-center line-clamp-2 text-[16px] leading-[1.5] text-[#1A3419]">
                {pkg.description}
              </p>
            )}

            {visibleProgramIcons.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
                {visibleProgramIcons.map((item) => (
                  <ProgramBadge
                    key={item.id}
                    iconSrc={item.iconSrc}
                    onError={() =>
                      setFailedProgramIds((prev) => ({
                        ...prev,
                        [item.id]: true,
                      }))
                    }
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex items-end justify-between gap-3 ">
            <div>
              {hasDiscount && (
                <span className="block text-[14px] font-medium text-[#267D32] line-through">
                  {currency} {pkg.price}
                </span>
              )}
              <span className="mt-0.5 block text-[32px] leading-none font-bold tracking-tight text-[#1A3419]">
                {currency} {displayPrice}
              </span>
            </div>

            <span className="inline-flex h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#267D32] px-6 text-[14px] font-medium text-white transition-colors group-hover:bg-[#1A3419]">
              <span>{t.packagesSection.bookNow}</span>
              <FiArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
