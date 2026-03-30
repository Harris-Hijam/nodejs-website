import { useState, useEffect, useCallback } from "react"
import type { BlogPost, CreatePostPayload } from "@/types/blog"
import { fetchPosts, createPost, deletePost } from "@/api/posts"

export function usePosts() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchPosts()
      setPosts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load posts")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const addPost = useCallback(async (payload: CreatePostPayload) => {
    const newPost = await createPost(payload)
    setPosts((prev) => [newPost, ...prev])
  }, [])

  const removePost = useCallback(async (id: string) => {
    await deletePost(id)
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  return { posts, loading, error, addPost, removePost, refetch: load }
}
