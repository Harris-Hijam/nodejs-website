import { useState } from "react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { usePosts } from "@/hooks/usePosts"
import { cn } from "@/lib/utils"
import SectionHeading from "@/components/SectionHeading"
import BlogPostForm from "@/components/BlogPostForm"
import { Calendar, Clock, ArrowRight, Tag, ChevronDown, PenLine, Trash2, Loader2 } from "lucide-react"

export default function BlogSection() {
  const { posts, loading, error, addPost, removePost } = usePosts()
  const [expandedPost, setExpandedPost] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const { ref, isVisible } = useScrollAnimation()

  const visiblePosts = showAll ? posts : posts.slice(0, 3)

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setDeletingId(id)
    try {
      await removePost(id)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section id="blog" className="relative py-24 sm:py-32">
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/blog-banner.png"
          alt=""
          className="w-full h-full object-cover opacity-10"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="relative container mx-auto px-6">
        <SectionHeading
          badge="Blog"
          title="Engineering Insights"
          subtitle="Deep dives into DevOps practices, infrastructure patterns, and lessons learned from production"
        />

        {/* Write a Post button */}
        <div className="flex justify-center mb-10">
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:shadow-[var(--shadow-gold)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
          >
            <PenLine size={16} />
            Write a Post
          </button>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-xl glass p-8 animate-pulse">
                <div className="h-5 w-2/3 rounded bg-border mb-3" />
                <div className="h-3 w-full rounded bg-border mb-2" />
                <div className="h-3 w-1/2 rounded bg-border" />
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="text-center py-12">
            <p className="text-destructive text-sm mb-4">{error}</p>
            <p className="text-muted-foreground text-xs">Blog posts will appear here once the API is available.</p>
          </div>
        )}

        {/* Posts list */}
        {!loading && !error && (
          <>
            <div ref={ref} className="space-y-4">
              {visiblePosts.map((post, i) => {
                const isExpanded = expandedPost === post.id

                return (
                  <article
                    key={post.id}
                    className={cn(
                      "group rounded-xl overflow-hidden transition-all duration-500 opacity-0",
                      post.featured ? "glass-gold" : "glass",
                      "hover:shadow-[var(--shadow-card-hover)]",
                      isVisible && "animate-fade-up"
                    )}
                    style={{ animationDelay: `${0.08 * i}s` }}
                  >
                    <div
                      className="p-6 sm:p-8 cursor-pointer"
                      onClick={() => setExpandedPost(isExpanded ? null : post.id)}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="flex-1">
                          {post.featured && (
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono font-semibold uppercase tracking-wider mb-3">
                              Featured
                            </span>
                          )}
                          <h3 className="font-display text-lg sm:text-xl font-bold text-foreground group-hover:text-gradient-gold transition-all mb-2">
                            {post.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                            {post.excerpt}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <Calendar size={12} />
                              {post.date}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} />
                              {post.readTime}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <Tag size={12} />
                              {post.tags.map((tag) => (
                                <span key={tag} className="px-2 py-0.5 rounded bg-surface-elevated text-muted-foreground font-mono">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={(e) => handleDelete(post.id, e)}
                            disabled={deletingId === post.id}
                            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all opacity-0 group-hover:opacity-100"
                            aria-label="Delete post"
                          >
                            {deletingId === post.id ? (
                              <Loader2 size={16} className="animate-spin" />
                            ) : (
                              <Trash2 size={16} />
                            )}
                          </button>
                          <button
                            className={cn(
                              "p-2 rounded-lg text-muted-foreground hover:text-foreground transition-all duration-300",
                              isExpanded && "rotate-180"
                            )}
                            aria-label={isExpanded ? "Collapse post" : "Expand post"}
                          >
                            <ChevronDown size={20} />
                          </button>
                        </div>
                      </div>

                      {/* Expanded content */}
                      <div
                        className={cn(
                          "overflow-hidden transition-all duration-500",
                          isExpanded ? "max-h-[800px] opacity-100 mt-6" : "max-h-0 opacity-0"
                        )}
                      >
                        <div className="border-t border-border/50 pt-6">
                          <div className="prose prose-sm max-w-none">
                            {post.content.split("\n\n").map((paragraph, pIdx) => (
                              <p key={pIdx} className="text-sm text-muted-foreground leading-relaxed mb-3 whitespace-pre-line">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Show more */}
            {posts.length > 3 && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gold/20 text-gold-light text-sm font-medium hover:bg-gold/5 transition-all duration-300"
                >
                  {showAll ? "Show Less" : `View All ${posts.length} Posts`}
                  <ArrowRight size={14} className={cn("transition-transform", showAll && "rotate-90")} />
                </button>
              </div>
            )}

            {posts.length === 0 && (
              <p className="text-center text-muted-foreground text-sm py-8">
                No posts yet. Be the first to write one!
              </p>
            )}
          </>
        )}
      </div>

      {/* Write Post Modal */}
      {showForm && (
        <BlogPostForm
          onSubmit={addPost}
          onClose={() => setShowForm(false)}
        />
      )}
    </section>
  )
}
