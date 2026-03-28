# Portfolio PRD — Sandeep Kumar

## Original Problem Statement
Build a professional, creative, animated portfolio website for Sandeep Kumar (Full Stack Software Engineer) based on his resume. Dark theme with blue/purple/green/orange accents, lots of motion effects and 3D elements.

## User Choices
- Theme: Dark with color accents (blue, purple, green, orange)
- Style: Creative/Animated (motion effects, 3D elements, particle animations)
- Profile photo: Provided by user

## Architecture
- **Frontend only**: React.js + Tailwind CSS + Framer Motion
- **No backend needed** (static portfolio)
- **Route**: Single page with smooth scroll navigation
- **Fonts**: Outfit (headings), Inter (body), JetBrains Mono (code/labels)

## What's Been Implemented

### v1.0 — Initial Build (Feb 2026)
- Full single-page portfolio with all sections
- Sticky glassmorphic navbar with mobile hamburger menu
- Hero section: animated particles, profile photo with glowing animated border, TypeAnimation typewriter, floating tech badges, stats
- About section: bio, profile thumbnail, 4 stat cards
- Skills section: 6 category cards with color-coded chips
- Experience timeline: Capgemini + GreenSupply with bullet points and tech tags
- Projects grid: 5 project cards with category badges, tech tags, and action buttons
- Education: 2 cards with GPA badges
- Certifications: 4 badge cards
- Contact: form (mailto) + contact info cards
- Footer: social links, back-to-top

### v1.2 — UI + Content Refinements (Mar 2026)
- **Responsiveness**: Hero layout changed from `justify-between` to `justify-center gap-12 xl:gap-20` for better balance on large/ultrawide screens; text block constrained to `max-w-[580px]`
- **Title updated**: Removed "Java & Spring Boot Expert" from TypeAnimation; new sequence leads with "Software Engineer | Full Stack Developer"
- **Experience label**: "Analyst @ Capgemini" → "Software Engineer @ Capgemini"
- **Removed**: "Open to opportunities" badge from Hero; all `// comment_style` labels from every section heading
- **Hero floating badges**: Replaced `<SpringBoot/>` → `Node.js`; `Java` → `AWS`; kept Flutter and Angular
- **Skills rule**: "Spring Boot" kept only in Skills > Backend category; removed from Hero, About bio, and tags
- **About bio**: Rewritten to highlight Node.js, AWS (Lambda, S3, SQS, SNS, EventBridge), Flutter — no Spring Boot
- **New section**: `Objective.js` — "Professional Objective" card added between Hero and About
- **Email functionality**: Backend `/api/contact` POST endpoint (FastAPI + smtplib); Contact form now POSTs to API with validation, loading state, error messages, and success animation. SMTP config in `.env` (fill SMTP_USER + SMTP_PASSWORD to activate real email delivery)
- Updated Skills to 6 properly grouped categories:
  - Languages: Java, JavaScript, Flutter (Dart), Python, C++
  - Frontend: Angular, AngularJS, HTML5, CSS3, Responsive UI
  - Backend: Node.js, REST APIs, Spring Boot, Express.js, Microservices, Knex.js
  - Mobile: Flutter, Dart, Android Dev, Cross-Platform
  - Databases: DynamoDB, MySQL, PostgreSQL, Firebase
  - Cloud & AWS: AWS Lambda, Amazon S3, Amazon EC2, SQS, SNS, EventBridge, Serverless
- Updated Capgemini role: "Software Engineer" + new AWS/Node.js responsibilities
- New Capgemini tech tags: Node.js, AWS Lambda, Amazon S3, SQS, SNS, EventBridge
- Added new Project: Enterprise Middleware Backend (Node.js + AWS)
- Updated WabiSabi project color to pink
- Updated About bio to reflect Node.js + AWS expertise
- Updated Hero description to mention Node.js, AWS

## Core Requirements (Static)
- Single-page portfolio
- All sections visible without login
- Mobile-responsive
- Smooth scroll navigation
- No backend/database needed

## Prioritized Backlog

### P0 (Done)
- [x] All portfolio sections implemented
- [x] Skills updated with Node.js, AWS, AWS Lambda, DynamoDB, REST APIs, S3, EC2, Flutter, Angular

### P1 (Next)
- [ ] Add real LinkedIn and GitHub profile URLs
- [ ] Add downloadable CV/resume button
- [ ] Add project live demo links

### P2 (Future)
- [ ] Add a "Blog" or "Articles" section
- [ ] Dark/Light mode toggle
- [ ] Add project screenshots/images to project cards
- [ ] Add visitor analytics

## Key Files
- `/app/frontend/src/App.js` — Root component
- `/app/frontend/src/components/Hero.js` — Hero section
- `/app/frontend/src/components/Skills.js` — Skills grid (most recently updated)
- `/app/frontend/src/components/Experience.js` — Work timeline (most recently updated)
- `/app/frontend/src/components/Projects.js` — Projects grid (most recently updated)
- `/app/frontend/src/components/About.js` — Bio + stats
- `/app/frontend/src/App.css` — Custom animations & shared styles

## Contact Details
- Email: sandeepkumarcu@hotmail.com
- Phone: +91 7260828734
- Location: Hyderabad, Telangana - 500075, India
