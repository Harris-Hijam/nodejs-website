import { Router, type Request, type Response } from "express";
import pool from "../db.js";

const router = Router();

// --- Helpers ---

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function calculateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function formatDate(d: Date = new Date()): string {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface BlogPostRow {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  read_time: string;
  tags: string[];
  featured: boolean;
  created_at: string;
}

function rowToPost(row: BlogPostRow) {
  return {
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    date: row.date,
    readTime: row.read_time,
    tags: row.tags,
    featured: row.featured,
    createdAt: row.created_at,
  };
}

// --- Routes ---

// GET /api/posts
router.get("/", async (_req: Request, res: Response) => {
  try {
    const result = await pool.query<BlogPostRow>(
      "SELECT * FROM blog_posts ORDER BY created_at DESC"
    );
    res.json({ posts: result.rows.map(rowToPost) });
  } catch (err) {
    console.error("GET /api/posts error:", err);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// GET /api/posts/:id
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query<BlogPostRow>(
      "SELECT * FROM blog_posts WHERE id = $1",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json(rowToPost(result.rows[0]));
  } catch (err) {
    console.error("GET /api/posts/:id error:", err);
    res.status(500).json({ error: "Failed to fetch post" });
  }
});

// POST /api/posts
router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, excerpt, content, tags, featured } = req.body;

    if (!title || !excerpt || !content) {
      res.status(400).json({ error: "title, excerpt, and content are required" });
      return;
    }

    // Generate slug, handle collisions
    let slug = slugify(title);
    let suffix = 0;
    while (true) {
      const candidate = suffix === 0 ? slug : `${slug}-${suffix}`;
      const existing = await pool.query(
        "SELECT id FROM blog_posts WHERE id = $1",
        [candidate]
      );
      if (existing.rows.length === 0) {
        slug = candidate;
        break;
      }
      suffix++;
    }

    const readTime = calculateReadTime(content);
    const date = formatDate();
    const postTags = Array.isArray(tags) ? tags : [];
    const isFeatured = featured === true;

    const result = await pool.query<BlogPostRow>(
      `INSERT INTO blog_posts (id, title, excerpt, content, date, read_time, tags, featured)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [slug, title, excerpt, content, date, readTime, postTags, isFeatured]
    );

    res.status(201).json(rowToPost(result.rows[0]));
  } catch (err) {
    console.error("POST /api/posts error:", err);
    res.status(500).json({ error: "Failed to create post" });
  }
});

// PUT /api/posts/:id
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, excerpt, content, tags, featured } = req.body;

    const existing = await pool.query<BlogPostRow>(
      "SELECT * FROM blog_posts WHERE id = $1",
      [id]
    );
    if (existing.rows.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    const current = existing.rows[0];
    const newTitle = title ?? current.title;
    const newExcerpt = excerpt ?? current.excerpt;
    const newContent = content ?? current.content;
    const newTags = tags !== undefined ? (Array.isArray(tags) ? tags : []) : current.tags;
    const newFeatured = featured !== undefined ? featured === true : current.featured;
    const newReadTime = content ? calculateReadTime(newContent) : current.read_time;
    const newDate = formatDate();

    const result = await pool.query<BlogPostRow>(
      `UPDATE blog_posts
       SET title = $1, excerpt = $2, content = $3, date = $4, read_time = $5, tags = $6, featured = $7
       WHERE id = $8
       RETURNING *`,
      [newTitle, newExcerpt, newContent, newDate, newReadTime, newTags, newFeatured, id]
    );

    res.json(rowToPost(result.rows[0]));
  } catch (err) {
    console.error("PUT /api/posts/:id error:", err);
    res.status(500).json({ error: "Failed to update post" });
  }
});

// DELETE /api/posts/:id
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query<BlogPostRow>(
      "DELETE FROM blog_posts WHERE id = $1 RETURNING *",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json(rowToPost(result.rows[0]));
  } catch (err) {
    console.error("DELETE /api/posts/:id error:", err);
    res.status(500).json({ error: "Failed to delete post" });
  }
});

export default router;
