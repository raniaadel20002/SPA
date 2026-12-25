'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'
import { toast } from 'sonner'
import {
  useCreateProgramReview,
  useProgramReviewAverage,
  useProgramReviews,
} from '@/features/reviews'
import { getTranslations } from '@/shared/i18n'

interface ProgramReviewsSectionProps {
  programId: number
  local?: string
}

const PAGE_SIZE = 4

export function ProgramReviewsSection({
  programId,
  local = 'en',
}: ProgramReviewsSectionProps) {
  const t = getTranslations(local)
  const { data: averageData } = useProgramReviewAverage(programId)
  const { data: reviewsData, isLoading } = useProgramReviews({
    EntityId: programId,
    PageNumber: 1,
    PageSize: 20,
  })
  const createReview = useCreateProgramReview()

  const [showForm, setShowForm] = useState(false)
  const [page, setPage] = useState(0)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [rate, setRate] = useState(0)
  const [comment, setComment] = useState('')

  const reviews = useMemo(() => reviewsData?.data ?? [], [reviewsData?.data])
  const averageRate = averageData?.data?.averageRate ?? 0
  const totalReviews = averageData?.data?.totalReviews ?? reviews.length

  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE))
  const currentReviews = reviews.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  )

  const breakdown = useMemo(() => {
    const counts = new Map<number, number>([
      [5, 0],
      [4, 0],
      [3, 0],
      [2, 0],
      [1, 0],
    ])
    for (const r of reviews) {
      const rounded = Math.min(5, Math.max(1, Math.round(r.rate)))
      counts.set(rounded, (counts.get(rounded) ?? 0) + 1)
    }
    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: counts.get(star) ?? 0,
      percent:
        reviews.length > 0
          ? ((counts.get(star) ?? 0) / reviews.length) * 100
          : 0,
    }))
  }, [reviews])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !comment.trim()) {
      toast.error(t.reviews.validationMissing, {
        position: 'top-center',
      })
      return
    }
    if (rate < 1) {
      toast.error(t.reviews.validationRating, {
        position: 'top-center',
      })
      return
    }

    createReview.mutate(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        entityId: programId,
        comment: comment.trim(),
        rate,
      },
      {
        onSuccess: () => {
          toast.success(t.reviews.submittedSuccess, {
            position: 'top-center',
          })
          setFirstName('')
          setLastName('')
          setEmail('')
          setPhone('')
          setRate(0)
          setComment('')
          setShowForm(false)
        },
      }
    )
  }

  return (
    <section aria-labelledby="program-reviews-heading" className="mt-14">
      <p className="text-[11px] font-bold tracking-[0.2em] text-[#267D32] uppercase">
        {t.reviews.eyebrow}
      </p>
      <h2
        id="program-reviews-heading"
        className="mt-1.5 font-serif text-[32px] leading-tight font-semibold text-[#1A3419] sm:text-[38px]"
      >
        {t.reviews.programHeading}
      </h2>

      <div className="mt-5 flex flex-col gap-6 rounded-[20px] border border-[#1A3419]/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-[44px] leading-none font-bold text-[#1A3419]">
              {totalReviews > 0 ? averageRate.toFixed(1) : '—'}
            </p>
            <div className="mt-1.5 flex items-center justify-center gap-0.5 text-[#38A832]">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar
                  key={star}
                  size={13}
                  className={
                    star <= Math.round(averageRate) ? 'fill-current' : 'opacity-30'
                  }
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-[#1A3419]/60">
              {totalReviews}{' '}
              {totalReviews === 1
                ? t.reviews.reviewSingular
                : t.reviews.reviewsPlural}
            </p>
          </div>

          <div className="w-48 space-y-1.5 sm:w-64">
            {breakdown.map((row) => (
              <div key={row.star} className="flex items-center gap-2 text-xs">
                <span className="w-5 text-[#1A3419]/75">{row.star}★</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1A3419]/10">
                  <div
                    className="h-full rounded-full bg-[#38A832]"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-5 text-right text-[#1A3419]/60">
                  {row.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[#267D32] bg-white px-5 text-xs font-semibold text-[#267D32] transition-colors cursor-pointer"
        >
          {showForm ? t.reviews.closeForm : t.reviews.writeReview}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-5 space-y-4 rounded-[20px] border border-[#1A3419]/10 bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder={t.reviews.firstNamePlaceholder}
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder={t.reviews.lastNamePlaceholder}
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.reviews.emailPlaceholder}
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.reviews.phonePlaceholder}
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#1A3419]">
              {t.reviews.ratingLabel}
            </span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRate(star)}
                aria-label={`${t.reviews.rateStarsPrefix} ${star} ${t.reviews.rateStarsSuffix}`}
                className="p-1 text-[#38A832]"
              >
                <FiStar
                  size={18}
                  className={
                    star <= rate
                      ? 'fill-current'
                      : 'fill-none opacity-35'
                  }
                />
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t.reviews.commentPlaceholderProgram}
            className="w-full rounded-xl border border-[#1A3419]/15 px-3.5 py-2.5 text-sm focus:border-[#267D32] focus:outline-none"
          />

          <button
            type="submit"
            disabled={createReview.isPending}
            className="h-10 rounded-full bg-[#267D32] px-6 text-xs font-semibold text-white hover:bg-[#1A3419] disabled:opacity-60"
          >
            {createReview.isPending
              ? t.reviews.submitting
              : t.reviews.submitReview}
          </button>
        </form>
      )}

      {isLoading ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-[18px] bg-[#E5F2C5]/35"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="mt-5 rounded-[18px] border border-[#1A3419]/10 bg-white/75 p-6 text-center text-sm text-[#1A3419]/65">
          {t.reviews.emptyProgram}
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {currentReviews.map((review) => {
              const initials = `${review.firstName?.[0] ?? ''}${review.lastName?.[0] ?? ''}`.toUpperCase()
              return (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-[18px] border border-[#1A3419]/10 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#38A832]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FiStar
                          key={star}
                          size={12}
                          className={
                            star <= Math.round(review.rate)
                              ? 'fill-current'
                              : 'opacity-30'
                          }
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-[#1A3419]/85">
                      {review.comment}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1A3419] text-[10px] font-semibold text-white">
                      {initials || 'G'}
                    </span>
                    <span className="text-xs font-medium text-[#1A3419]/80">
                      {review.firstName} {review.lastName}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                aria-label={t.reviews.previousPage}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A3419]/15 bg-white text-[#1A3419] disabled:opacity-40"
              >
                <FiChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPage(idx)}
                    aria-label={`${t.reviews.pagePrefix} ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === page ? 'w-5 bg-[#1A3419]' : 'w-2 bg-[#1A3419]/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                aria-label={t.reviews.nextPage}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1A3419] text-white disabled:opacity-40"
              >
                <FiChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
