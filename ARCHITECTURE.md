# 🏗️ Vikas Portfolio - Architecture

## Overview

This repository contains the source code for my personal portfolio website.

The project is intentionally built using production-grade engineering practices instead of being a simple frontend portfolio.

The primary objective is to showcase software engineering quality, architecture, maintainability, and user experience.

---

# Technology Stack

| Technology     | Purpose         |
| -------------- | --------------- |
| Next.js        | React Framework |
| TypeScript     | Type Safety     |
| Tailwind CSS   | Styling         |
| Framer Motion  | Animations      |
| shadcn/ui      | UI Components   |
| Lucide Icons   | Icons           |
| GitHub Actions | CI/CD           |
| Vercel         | Deployment      |

---

# Project Structure

```
app/
components/
constants/
data/
hooks/
lib/
public/
types/
```

---

# Components

```
components/

layout/
Navbar
Footer

sections/
Hero
About
Skills
Experience
Projects
Contact

shared/
Reusable Components

ui/
Reusable UI Components
```

---

# Data Layer

All application content lives inside the `data/` directory.

Example:

```
profile.ts
projects.ts
skills.ts
experience.ts
navigation.ts
socials.ts
```

UI components consume data instead of hardcoding values.

---

# Design Principles

- Component First
- Mobile First
- Accessibility
- Performance
- Reusability
- Type Safety
- Clean Code

---

# Git Workflow

No development happens directly on `main`.

Every feature is implemented in its own branch.

Example:

```
main

↓

feature/navbar

↓

feature/projects

↓

feature/contact
```

---

# Branch Naming

```
feature/<feature-name>

fix/<bug>

refactor/<module>

docs/<documentation>

chore/<maintenance>
```

---

# Versioning

Semantic Versioning is followed.

Example

```
0.1.0

↓

0.2.0

↓

0.3.0

↓

1.0.0
```

Every merge to `main` must include a version update.

The following files must always stay in sync:

- package.json
- package-lock.json

---

# Commit Convention

```
feat:

fix:

refactor:

style:

docs:

test:

chore:
```

Examples

```
feat: create hero section

feat: add responsive navbar

fix: mobile navigation

docs: update architecture

chore: bump version to 0.2.0
```

---

# Development Workflow

1. Create Feature Branch
2. Implement Feature
3. Test
4. Update Version
5. Commit
6. Push
7. Open Pull Request
8. Merge

---

# Performance Goals

Lighthouse Score

Performance
95+

Accessibility
100

SEO
100

Best Practices
100

---

# Future Enhancements

- Blog
- AI Assistant
- Command Palette
- Theme Switcher
- GitHub Activity
- Testimonials
- Interactive Timeline
- Project Search
- CMS Integration

---

# Author

Vikas Bhat

Senior QA Architect

AI Driven Quality Engineering
