import { GalleryGrid } from '@/components/UserComp/Gallery/GalleryGrid/GalleryGrid'

interface GalleryPageProps {
  params: Promise<{ local: string }>
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { local } = await params

  return (
    <main>
      <GalleryGrid local={local} />
    </main>
  )
}
