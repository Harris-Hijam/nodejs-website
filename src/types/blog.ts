export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  tags: string[]
  featured: boolean
}

export interface CreatePostPayload {
  title: string
  excerpt: string
  content: string
  tags: string[]
  featured: boolean
}

export type UpdatePostPayload = Partial<CreatePostPayload>
