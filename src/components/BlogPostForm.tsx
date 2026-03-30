import { useState } from "react"
import { cn } from "@/lib/utils"
import type { CreatePostPayload } from "@/types/blog"
import { X, Send, Loader2 } from "lucide-react"

interface BlogPostFormProps {
  onSubmit: (payload: CreatePostPayload) => Promise<void>
  onClose: () => void
}

export default function BlogPostForm({ onSubmit, onClose }: BlogPostFormProps) {
  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [tagsInput, setTagsInput] = useState("")
  const [featured, setFeatured] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const tags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)

      await onSubmit({ title, excerpt, content, tags, featured })
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create post")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass rounded-2xl border-gradient-gold animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-0">
          <h2 className="font-display text-xl font-bold text-foreground">
            Write a New Post
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-gold/10 transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="px-4 py-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="post-title" className="block text-sm font-medium text-foreground mb-2">
              Title
            </label>
            <input
              id="post-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
              placeholder="Your post title"
            />
          </div>

          <div>
            <label htmlFor="post-excerpt" className="block text-sm font-medium text-foreground mb-2">
              Excerpt
            </label>
            <textarea
              id="post-excerpt"
              required
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none"
              placeholder="A short summary of your post..."
            />
          </div>

          <div>
            <label htmlFor="post-content" className="block text-sm font-medium text-foreground mb-2">
              Content
            </label>
            <textarea
              id="post-content"
              required
              rows={10}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-y"
              placeholder="Write your blog post content here..."
            />
          </div>

          <div>
            <label htmlFor="post-tags" className="block text-sm font-medium text-foreground mb-2">
              Tags
            </label>
            <input
              id="post-tags"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
              placeholder="Kubernetes, Docker, CI/CD (comma-separated)"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFeatured(!featured)}
              className={cn(
                "relative w-10 h-5 rounded-full transition-colors duration-200",
                featured ? "bg-primary" : "bg-border"
              )}
              role="switch"
              aria-checked={featured}
              aria-label="Mark as featured"
            >
              <span
                className={cn(
                  "absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-foreground transition-transform duration-200",
                  featured && "translate-x-5"
                )}
              />
            </button>
            <span className="text-sm text-muted-foreground">Featured post</span>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-surface-elevated transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:shadow-[var(--shadow-gold)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
            >
              {submitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  Publishing...
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Send size={16} />
                  Publish Post
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
