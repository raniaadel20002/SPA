import { useEffect, useRef } from 'react'
import {
  blogsService,
  type Blog,
  type UploadBlogImageDto,
  type UploadBlogSectionImageDto,
} from '@/features/blogs'
import { resolveSavedSectionId, type SectionDraft } from './BlogSectionItem'

function findMatchingSection(
  sections: ReadonlyArray<{
    id: number
    sectionNumber: number
    title: string
    content: string
  }> | undefined,
  id: number,
  sectionNumber: number,
  index: number
) {
  if (!sections || sections.length === 0) return undefined
  return (
    sections.find((item) => item.id === id) ??
    sections.find((item) => item.sectionNumber === sectionNumber) ??
    sections[index]
  )
}

export function buildInitialBlogSections(
  blog: Blog | null,
  deBlog?: Blog,
  frBlog?: Blog
): SectionDraft[] {
  return (
    blog?.blogSections?.map((s, index) => {
      const deSection = findMatchingSection(
        deBlog?.blogSections,
        s.id,
        s.sectionNumber,
        index
      )
      const frSection = findMatchingSection(
        frBlog?.blogSections,
        s.id,
        s.sectionNumber,
        index
      )

      return {
        clientKey: `saved-${s.id}-${s.sectionNumber}-${index}`,
        id: s.id,
        sectionNumber: s.sectionNumber,
        title: {
          en: s.title ?? '',
          de: deSection?.title,
          fr: frSection?.title,
        },
        content: {
          en: s.content ?? '',
          de: deSection?.content,
          fr: frSection?.content,
        },
        imageUrl: s.imageUrl,
        imageFile: null,
        previewUrl: null,
      }
    }) ?? []
  )
}

export function useBlobUrlRegistry() {
  const blobUrlsRef = useRef<Set<string>>(new Set())

  const registerBlobUrl = (file: File | null): string | null => {
    if (!file) return null
    const url = URL.createObjectURL(file)
    blobUrlsRef.current.add(url)
    return url
  }

  const revokeBlobUrl = (url: string | null | undefined) => {
    if (!url) return
    URL.revokeObjectURL(url)
    blobUrlsRef.current.delete(url)
  }

  useEffect(() => {
    const activeUrls = blobUrlsRef.current
    return () => {
      for (const url of activeUrls) {
        URL.revokeObjectURL(url)
      }
      activeUrls.clear()
    }
  }, [])

  return { registerBlobUrl, revokeBlobUrl }
}

interface UploadBlogMediaOptions {
  savedBlog: Blog
  coverFile: File | null
  draftSections: SectionDraft[]
  locale: string
  uploadCover: (dto: UploadBlogImageDto) => Promise<unknown>
  uploadSectionImage: (dto: UploadBlogSectionImageDto) => Promise<unknown>
}

export async function uploadBlogMedia({
  savedBlog,
  coverFile,
  draftSections,
  locale,
  uploadCover,
  uploadSectionImage,
}: UploadBlogMediaOptions): Promise<void> {
  if (coverFile) {
    await uploadCover({
      blogId: savedBlog.id,
      file: coverFile,
    })
  }

  const draftsWithFiles = draftSections
    .map((draft, index) => ({ draft, index }))
    .filter(({ draft }) => Boolean(draft.imageFile))

  if (draftsWithFiles.length === 0) return

  let serverSections = savedBlog.blogSections ?? []
  const needsLookup = draftsWithFiles.some(
    ({ draft, index }) =>
      resolveSavedSectionId(serverSections, draft, index) === null
  )

  if (needsLookup) {
    const freshBlog = await blogsService.getById({
      id: savedBlog.id,
      acceptLanguage: locale,
    })
    serverSections = freshBlog.data?.blogSections ?? serverSections
  }

  for (const { draft, index } of draftsWithFiles) {
    if (!draft.imageFile) continue
    const targetSectionId = resolveSavedSectionId(serverSections, draft, index)
    if (!targetSectionId) {
      throw new Error(
        `Could not resolve ID for Section #${draft.sectionNumber} to upload its image.`
      )
    }
    await uploadSectionImage({
      blogId: savedBlog.id,
      sectionId: targetSectionId,
      file: draft.imageFile,
    })
  }
}
