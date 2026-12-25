import { BlogDetails } from '@/components/UserComp/Blogs/BlogDetails/BlogDetails'

interface BlogDetailsPageProps {
  params: Promise<{ local: string; slug: string }>
}

export default async function BlogDetailsPage({
  params,
}: BlogDetailsPageProps) {
  const { local, slug } = await params

  return (
    <main>
      <BlogDetails local={local} slug={slug} />
    </main>
  )
}
