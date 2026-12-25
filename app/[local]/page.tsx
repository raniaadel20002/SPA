import { BlogsSection } from '@/components/UserComp/Home/Blogs/BlogsSection'
import { FAQSection } from '@/components/UserComp/Home/FAQ/FAQSection'
import { GallerySection } from '@/components/UserComp/Home/Gallery/GallerySection'
import { HeroSection } from '@/components/UserComp/Home/Hero/HeroSection'
import { PackagesSection } from '@/components/UserComp/Home/Packages/PackagesSection'
import { ProgramsSection } from '@/components/UserComp/Home/Programs/ProgramsSection'
import { WhyChooseUsSection } from '@/components/UserComp/Home/WhyChooseUs/WhyChooseUsSection'

interface HomePageProps {
  params: Promise<{ local: string }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { local } = await params

  return (
    <main>
      <HeroSection local={local} />
      <PackagesSection local={local} />
      <ProgramsSection local={local} />
      <WhyChooseUsSection local={local} />
      <GallerySection local={local} />
      <BlogsSection local={local} />
      <FAQSection local={local} />
    </main>
  )
}
