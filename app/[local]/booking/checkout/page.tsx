import { BookingCheckoutView } from '@/components/UserComp/Booking/BookingCheckout/BookingCheckoutView'

interface BookingCheckoutPageProps {
  params: Promise<{ local: string }>
}

export default async function BookingCheckoutPage({
  params,
}: BookingCheckoutPageProps) {
  const { local } = await params

  return (
    <main>
      <BookingCheckoutView local={local} />
    </main>
  )
}
