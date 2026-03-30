# DevOps Portfolio

A modern, awards-style personal portfolio website built for DevOps engineers. Three-tier architecture with a React frontend, Express.js API, and PostgreSQL database. Features a cinematic dark theme with gold accents, particle animations, scroll-triggered effects, and a fully dynamic blog with CRUD functionality.

## Architecture

```
Browser → nginx (:80) → /api/* → Express backend (:3001) → PostgreSQL (:5432)
                       → /*    → React SPA (static files)
```

## Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS, Vite
- **Backend:** Express.js, TypeScript, node-postgres (pg)
- **Database:** PostgreSQL 16
- **Containerization:** Docker (multi-stage), Docker Compose, Nginx

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- [Docker](https://www.docker.com/get-started/) and Docker Compose
- [PostgreSQL](https://www.postgresql.org/) (only for local dev without Docker)

## Quick Start with Docker Compose

The fastest way to run the full stack on any machine:

```bash
git clone <your-repo-url>
cd Project-website
docker compose up --build
```

The app will be available at `http://localhost`.

To stop and remove containers:

```bash
docker compose down
```

To stop and also delete the database volume:

```bash
docker compose down -v
```

## Local Development (Without Docker)

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Project-website
```

### 2. Set Up PostgreSQL

Start a local PostgreSQL instance (or use Docker for just the database):

```bash
docker run -d --name portfolio-db \
  -e POSTGRES_DB=portfolio \
  -e POSTGRES_USER=portfolio \
  -e POSTGRES_PASSWORD=portfolio_dev \
  -p 5432:5432 \
  postgres:16-alpine
```

### 3. Start the Backend

```bash
cd server
npm install
export DATABASE_URL="postgresql://portfolio:portfolio_dev@localhost:5432/portfolio"
npm run dev
```

The API will be running at `http://localhost:3001`. The database table is auto-created and seeded with 5 sample blog posts on first startup.

### 4. Start the Frontend

In a separate terminal:

```bash
cd Project-website
npm install
npm run dev
```

The app will be available at `http://localhost:5173`. The Vite dev server proxies `/api` requests to the backend automatically.

### 5. Build for Production

```bash
npm run build
```

## API Endpoints

| Method | Path             | Description     |
| ------ | ---------------- | --------------- |
| GET    | /api/posts       | List all posts  |
| GET    | /api/posts/:id   | Get single post |
| POST   | /api/posts       | Create a post   |
| PUT    | /api/posts/:id   | Update a post   |
| DELETE | /api/posts/:id   | Delete a post   |
| GET    | /api/health      | Health check    |

The server auto-generates `id` (slug from title), `date` (formatted), and `readTime` (calculated from content word count).

## Project Structure

```
├── docker-compose.yml          # Orchestrates all 3 services
├── Dockerfile                  # Frontend: multi-stage (node → nginx)
├── nginx.conf                  # Nginx: SPA routing + /api proxy
├── .env.example                # Environment variable reference
├── package.json                # Frontend dependencies
├── vite.config.ts              # Vite config with /api dev proxy
├── tailwind.config.ts          # Design tokens & custom animations
├── public/
│   └── images/                 # Hero & section images
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css               # Design system variables & utilities
│   ├── types/
│   │   └── blog.ts             # Shared BlogPost interface
│   ├── api/
│   │   └── posts.ts            # API client (fetch wrappers)
│   ├── hooks/
│   │   ├── usePosts.ts         # Blog CRUD hook
│   │   └── useScrollAnimation.ts
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ParticleField.tsx
│   │   ├── BlogPostForm.tsx    # Create post modal
│   │   └── sections/
│   │       ├── HeroSection.tsx
│   │       ├── AboutSection.tsx
│   │       ├── SkillsSection.tsx
│   │       ├── ProjectsSection.tsx
│   │       ├── BlogSection.tsx
│   │       └── ContactSection.tsx
│   └── lib/
│       └── utils.ts
└── server/
    ├── Dockerfile              # Backend: multi-stage (tsc → node)
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── index.ts            # Express entry point
        ├── db.ts               # PostgreSQL pool + table init
        ├── seed.ts             # 5 seed blog posts
        └── routes/
            └── posts.ts        # CRUD route handlers
```

## Customization

### Design Tokens

All colors, gradients, shadows, and animations are defined as CSS variables in `src/index.css` and extended in `tailwind.config.ts`. Edit the `--gold`, `--background`, `--surface`, and `--gradient-*` variables to change the theme.

### Content

- **Hero:** `src/components/sections/HeroSection.tsx`
- **About & Bio:** `src/components/sections/AboutSection.tsx`
- **Skills:** `src/components/sections/SkillsSection.tsx`
- **Projects:** `src/components/sections/ProjectsSection.tsx`
- **Blog Posts:** Created dynamically via the website UI
- **Contact Info:** `src/components/sections/ContactSection.tsx`

## Available Scripts

### Frontend

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start Vite dev server (port 5173)  |
| `npm run build`   | TypeScript check + production build|
| `npm run preview` | Preview production build locally   |

### Backend (from `server/` directory)

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start with hot-reload (tsx watch)  |
| `npm run build`   | Compile TypeScript to dist/        |
| `npm start`       | Run compiled production server     |

### Docker Compose

| Command                       | Description                    |
| ----------------------------- | ------------------------------ |
| `docker compose up --build`   | Build and start all services   |
| `docker compose down`         | Stop all services              |
| `docker compose down -v`      | Stop and delete database data  |