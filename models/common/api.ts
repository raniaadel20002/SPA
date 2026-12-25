export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface PaginationParams {
  PageNumber?: number
  PageSize?: number
}

export interface ProblemDetails {
  type?: string
  title?: string
  status?: number
  detail?: string
  instance?: string
  [key: string]: unknown
}

export interface LocalizedTextFields {
  en?: string
  fr?: string
  ru?: string
  ro?: string
  pl?: string
}
