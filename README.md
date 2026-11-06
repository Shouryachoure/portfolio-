# Shourya Choure — Futuristic 3D Developer Portfolio

> **"Engineering the future, one idea at a time."**  
> An award-winning, immersive 3D developer portfolio for **Shourya Choure** — AI & Machine Learning Engineering Student, Full-Stack Developer, and AI Product Builder.

---

## 🌟 Visual Identity & Key Highlights

- **Aesthetic**: Deep midnight navy / black theme (`#030712`), electric blue primary accents (`#38bdf8`), and violet glow accents (`#8b5cf6`).
- **Interactive 3D Centerpiece**: Built with **React Three Fiber** and **Three.js**, featuring an abstract AI core nucleus, geodesic wireframe rings, rotating gyroscope orbits, particle constellation field, and mouse-responsive parallax damping.
- **Glassmorphism & Micro-Interactions**: Dark glassmorphic panels with subtle borders, smooth hover elevations, dynamic active scroll spy navbar, and custom desktop cursor with interactive magnetic scaling.
- **Power Features**:
  - `Cmd+K` / `Ctrl+K` Command Palette for instant navigation.
  - Interactive Project Case Study modals with architecture and feature deep dives.
  - Verified CV modal with instant PDF download (`public/resume.pdf`).
  - Real functional contact form with client-side validation, anti-spam honeypot, confetti celebration (`canvas-confetti`), and Next.js API route (`/api/contact`).
  - Dynamic SEO optimization: OpenGraph cards, Twitter preview, JSON-LD structured data (`schema.org/Person`), dynamic `sitemap.xml`, and `robots.txt`.

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router, Server Components)
- **Language**: TypeScript 5 (Strict type safety)
- **Styling**: Tailwind CSS v4 with custom glassmorphic utility classes
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations**: Framer Motion
- **Icons**: Lucide React + Custom SVG Brand Icons
- **Effects**: Canvas Confetti

---

## 📁 Project Architecture

```
portfolio/
├── public/
│   ├── projects/
│   │   ├── lifelink.svg          # Custom telemetry radar illustration
│   │   ├── cypher-os.svg         # Voice AI waveform core illustration
│   │   ├── fitmate.svg           # Biometric macro rings illustration
│   │   ├── force-fitness.svg     # Operations hub gauge illustration
│   │   └── midnight-builds.svg   # Studio crescent constellation illustration
│   ├── favicon.svg               # Futuristic monogram favicon
│   ├── og-image.svg              # 1200x630 OpenGraph social share card
│   └── resume.pdf                # Placeholder resume document
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts      # Contact API handler with validation
│   │   ├── layout.tsx            # Root layout with Space Grotesk & Inter, JSON-LD
│   │   ├── page.tsx              # Main portfolio assemblage
│   │   ├── globals.css           # Tailwind v4 styles, custom scrollbar & glows
│   │   ├── sitemap.ts            # Dynamic sitemap generator
│   │   └── robots.ts             # Dynamic robots.txt generator
│   ├── components/
│   │   ├── Navbar.tsx            # Floating glass navbar with scroll spy & mobile drawer
│   │   ├── Hero.tsx              # Impactful hero with staggered typography & CTAs
│   │   ├── Scene3D.tsx           # React Three Fiber 3D core with particles & orbits
│   │   ├── ThreeCanvas.tsx       # Dynamic R3F Canvas with responsive fallback
│   │   ├── About.tsx             # "Beyond the Code" split layout & live IST time
│   │   ├── Skills.tsx            # Categorized interactive skill cards
│   │   ├── Projects.tsx          # Featured project cards with filters & modal triggers
│   │   ├── ProjectModal.tsx      # Deep dive case study drawer with architecture
│   │   ├── Experience.tsx        # "Where I've Built" - Midnight Builds role
│   │   ├── Education.tsx         # B.Tech AIML at SB Jain / RTMNU Nagpur
│   │   ├── Achievements.tsx      # Compact verified achievements & honors
│   │   ├── Contact.tsx           # Validated contact form with confetti
│   │   ├── Footer.tsx            # Dynamic copyright & back to top
│   │   ├── CustomCursor.tsx      # Smooth desktop cursor
│   │   ├── ResumeModal.tsx       # Resume preview & PDF download modal
│   │   ├── CommandPalette.tsx    # Cmd+K quick navigation search modal
│   │   └── BrandIcons.tsx        # Pixel-perfect GitHub & LinkedIn SVG icons
│   ├── data/
│   │   ├── personal.ts           # Central personal bio, socials, philosophy & stats
│   │   ├── projects.ts           # All 5 projects with full details & links
│   │   ├── skills.ts             # Categorized skill taxonomy
│   │   ├── experience.ts         # Work history & freelance details
│   │   ├── education.ts          # Degree, university, coursework & CGPA
│   │   └── achievements.ts       # Verified competitions & milestones
│   ├── hooks/
│   │   ├── useScrollSpy.ts       # Smooth active section tracking
│   │   └── useMediaQuery.ts      # Mobile & prefers-reduced-motion detection
│   ├── lib/
│   │   └── utils.ts              # cn() tailwind merger utility
│   └── types/
│       └── index.ts              # Complete TypeScript definitions
```

---

## ✏️ How to Customize Your Information

All personal data, links, credentials, and project information are organized in `src/data/`:

| File | What to Edit |
| --- | --- |
| `src/data/personal.ts` | Your email (`shourya.choure@example.com`), GitHub URL, LinkedIn URL, bio, and stats. |
| `src/data/projects.ts` | GitHub repository URLs and demo URLs for LifeLink, Cypher OS, FitMate, Force Fitness, and Midnight Builds (`https://midnightbuildsdev.ai.studio/`). |
| `src/data/experience.ts` | Freelance dates, roles, and project impact bullets for Midnight Builds. |
| `src/data/education.ts` | Graduation year, CGPA placeholder (`"Cumulative GPA on record"`), and coursework. |
| `src/data/skills.ts` | Add or update technical skills and tools across categories. |
| `src/data/achievements.ts` | Update verified hackathons, competitions, and academic milestones. |
| `public/resume.pdf` | Replace with your actual compiled PDF resume. |

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Run Production Build Locally
```bash
npm run start
```

---

## 🚢 Deployment to Vercel & GitHub

### GitHub Setup
1. Initialize git and commit:
   ```bash
   git init
   git add .
   git commit -m "feat: complete futuristic 3D developer portfolio"
   ```
2. Create a new repository on GitHub (e.g. `shouryachoure-portfolio`).
3. Add remote and push:
   ```bash
   git remote add origin https://github.com/shouryachoure/portfolio.git
   git branch -M main
   git push -u origin main
   ```

### Vercel Deployment
1. Log in to [Vercel](https://vercel.com) with GitHub.
2. Click **Add New Project** and select your `portfolio` repository.
3. Framework Preset: **Next.js** (automatically detected).
4. *(Optional)* Add Environment Variables in Vercel Project Settings:
   - `CONTACT_WEBHOOK_URL`: Optional Discord/Slack or automation webhook to receive instant contact form notifications.
5. Click **Deploy**. Vercel will build and deploy your site to a global edge CDN with automatic SSL.

---

## 🛡 License

MIT License &copy; 2026 Shourya Choure.
