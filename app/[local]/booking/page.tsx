import { BookingCartView } from '@/components/UserComp/Booking/BookingCart/BookingCartView'

interface BookingCartPageProps {
  params: Promise<{ local: string }>
}

export default async function BookingCartPage({
  params,
}: BookingCartPageProps) {
  const { local } = await params

  return (
    <main>
      <BookingCartView local={local} />
    </main>
  )
}
