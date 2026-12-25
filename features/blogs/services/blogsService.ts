import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  Blog,
  CreateBlogDto,
  GetAllBlogsParams,
  GetBlogByIdParams,
  UpdateBlogDto,
  UploadBlogImageDto,
  UploadBlogSectionImageDto,
} from '@/models/blogs/blog'

const BLOG_ENDPOINTS = {
  base: '/api/Blogs',
  byId: (id: number) => `/api/Blogs/${id}`,
  uploadImage: '/api/Blogs/image',
  uploadSectionImage: '/api/Blogs/section/image',
  deleteImage: (id: number) => `/api/Blogs/${id}/image`,
  deleteSectionImage: (sectionId: number) =>
    `/api/Blogs/section/${sectionId}/image`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const blogsService = {
  async getAll(params?: GetAllBlogsParams): Promise<ApiResponse<Blog[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }

    const { data } = await apiClient.get<ApiResponse<Blog[]>>(
      BLOG_ENDPOINTS.base,
      {
        params: queryParams,
        headers: {
          'Accept-Language': params?.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async getById(params: GetBlogByIdParams): Promise<ApiResponse<Blog>> {
    const { data } = await apiClient.get<ApiResponse<Blog>>(
      BLOG_ENDPOINTS.byId(params.id),
      {
        headers: {
          'Accept-Language': params.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateBlogDto): Promise<ApiResponse<Blog>> {
    const { data } = await apiClient.post<ApiResponse<Blog>>(
      BLOG_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update(payload: UpdateBlogDto): Promise<ApiResponse<Blog>> {
    const { data } = await apiClient.put<ApiResponse<Blog>>(
      BLOG_ENDPOINTS.byId(payload.id),
      payload
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      BLOG_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },

  async uploadImage({
    blogId,
    file,
  }: UploadBlogImageDto): Promise<ApiResponse<string>> {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await apiClient.post<ApiResponse<string>>(
      BLOG_ENDPOINTS.uploadImage,
      formData,
      {
        params: { blogid: blogId },
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return ensureSuccess(data)
  },

  async uploadSectionImage({
    blogId,
    sectionId,
    file,
  }: UploadBlogSectionImageDto): Promise<ApiResponse<string>> {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await apiClient.post<ApiResponse<string>>(
      BLOG_ENDPOINTS.uploadSectionImage,
      formData,
      {
        params: { blogid: blogId, sectionid: sectionId },
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return ensureSuccess(data)
  },

  async deleteImage(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      BLOG_ENDPOINTS.deleteImage(id)
    )
    return ensureSuccess(data)
  },

  async deleteSectionImage(sectionId: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      BLOG_ENDPOINTS.deleteSectionImage(sectionId)
    )
    return ensureSuccess(data)
  },
}
