'use client'

import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

interface HeroSliderControlsProps {
  total: number
  activeIndex: number
  onPrev: () => void
  onNext: () => void
  onSelect: (index: number) => void
  previousLabel: string
  nextLabel: string
  slidePrefix: string
  className?: string
}

export function HeroSliderControls({
  total,
  activeIndex,
  onPrev,
  onNext,
  onSelect,
  previousLabel,
  nextLabel,
  slidePrefix,
  className = '',
}: HeroSliderControlsProps) {
  if (total <= 1) return null

  return (
    <div
      className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#1A3419]/12 bg-[#F8F8EF]/95 px-2.5 py-1.5 shadow-[0_8px_20px_rgba(26,52,25,0.14)] backdrop-blur-md ${className}`}
    >
      <button
        type="button"
        onClick={onPrev}
        aria-label={previousLabel}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#1A3419] transition-colors hover:bg-[#E5F2C5] hover:text-[#267D32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#267D32]"
      >
        <FiChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
      </button>

      <div
        className="flex items-center gap-1.5"
        role="group"
        aria-label={slidePrefix}
      >
        {Array.from({ length: total }, (_, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`${slidePrefix} ${index + 1}`}
              aria-current={isActive ? 'true' : undefined}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#267D32] ${
                isActive
                  ? 'w-5 bg-[#267D32]'
                  : 'w-2 bg-[#1A3419]/25 hover:bg-[#1A3419]/50'
              }`}
            />
          )
        })}
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label={nextLabel}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#1A3419] transition-colors hover:bg-[#E5F2C5] hover:text-[#267D32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#267D32]"
      >
        <FiChevronRight size={16} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}
