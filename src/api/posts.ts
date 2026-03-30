import type { BlogPost, CreatePostPayload, UpdatePostPayload } from "@/types/blog"

const BASE = "/api/posts"

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Request failed" }))
    throw new Error(body.error || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function fetchPosts(): Promise<BlogPost[]> {
  const res = await fetch(BASE)
  const data = await handleResponse<{ posts: BlogPost[] }>(res)
  return data.posts
}

export async function fetchPost(id: string): Promise<BlogPost> {
  const res = await fetch(`${BASE}/${id}`)
  return handleResponse<BlogPost>(res)
}

export async function createPost(payload: CreatePostPayload): Promise<BlogPost> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  return handleResponse<BlogPost>(res)
}

export async function updatePost(id: string, payload: UpdatePostPayload): Promise<BlogPost> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  return handleResponse<BlogPost>(res)
}

export async function deletePost(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" })
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Request failed" }))
    throw new Error(body.error || `HTTP ${res.status}`)
  }
}
