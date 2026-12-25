'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'
import { toast } from 'sonner'
import {
  useCreatePackageReview,
  usePackageReviewAverage,
  usePackageReviews,
} from '@/features/reviews'

interface PackageReviewsSectionProps {
  packageId: number
}

const PAGE_SIZE = 4

export function PackageReviewsSection({
  packageId,
}: PackageReviewsSectionProps) {
  const { data: averageData } = usePackageReviewAverage(packageId)
  const { data: reviewsData, isLoading } = usePackageReviews({
    EntityId: packageId,
    PageNumber: 1,
    PageSize: 20,
  })
  const createReview = useCreatePackageReview()

  const [showForm, setShowForm] = useState(false)
  const [page, setPage] = useState(0)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [rate, setRate] = useState(5)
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
      toast.error('Please fill in your name and review comment.', {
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
        entityId: packageId,
        comment: comment.trim(),
        rate,
      },
      {
        onSuccess: () => {
          toast.success('Thank you! Your review has been submitted.', {
            position: 'top-center',
          })
          setFirstName('')
          setLastName('')
          setEmail('')
          setPhone('')
          setRate(5)
          setComment('')
          setShowForm(false)
        },
      }
    )
  }

  return (
    <section aria-labelledby="package-reviews-heading" className="mt-14">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#267D32] uppercase">
        GUEST REVIEWS
      </p>
      <h2
        id="package-reviews-heading"
        className="mt-1.5 font-serif text-[32px] leading-tight font-normal text-[#1A3419] sm:text-[38px]"
      >
        What guests say about this package
      </h2>

      <div className="mt-5 flex flex-col gap-6 rounded-[20px] border border-[#1A3419]/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="font-serif text-[44px] leading-none font-semibold text-[#1A3419]">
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
              {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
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
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[#1A3419]/20 bg-white px-5 text-xs font-semibold text-[#1A3419] transition-colors hover:border-[#267D32] hover:text-[#267D32]"
        >
          {showForm ? 'Close form' : 'Write your review'}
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
              placeholder="First name *"
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name *"
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp"
              className="h-10 rounded-xl border border-[#1A3419]/15 px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#1A3419]">Rating:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRate(star)}
                aria-label={`Rate ${star} stars`}
                className="p-1 text-[#38A832]"
              >
                <FiStar
                  size={18}
                  className={star <= rate ? 'fill-current' : 'opacity-30'}
                />
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience with this package *"
            className="w-full rounded-xl border border-[#1A3419]/15 px-3.5 py-2.5 text-sm focus:border-[#267D32] focus:outline-none"
          />

          <button
            type="submit"
            disabled={createReview.isPending}
            className="h-10 rounded-full bg-[#267D32] px-6 text-xs font-semibold text-white hover:bg-[#1A3419] disabled:opacity-60"
          >
            {createReview.isPending ? 'Submitting...' : 'Submit Review'}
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
          No guest reviews have been published for this package yet.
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
                aria-label="Previous reviews"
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
                    aria-label={`Reviews page ${idx + 1}`}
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
                aria-label="Next reviews"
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
