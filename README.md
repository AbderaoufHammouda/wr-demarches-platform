# WR DEMARCHE — Campus France Platform

<div align="center">

![WR DEMARCHE](https://img.shields.io/badge/WR%20DEMARCHE-Campus%20France-0A3D91?style=for-the-badge&logo=graduation-cap)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss)

**Complete Campus France support platform for Algerian students**

[🌐 Live Demo](#) · [📬 Contact](mailto:contact@wrdemarche.com) · [💬 WhatsApp](https://wa.me/213000000000)

</div>

---

## ✨ Features

- 🌍 **Bilingual** — Full French / English language toggle
- 🌙 **Dark / Light mode** — Persisted across sessions via `localStorage`
- 📱 **Fully responsive** — Mobile-first design
- ⚡ **Blazing fast** — Vite 7 + React 19 + TanStack Router
- 🎨 **Premium UI** — Glassmorphism, smooth animations, micro-interactions
- 📋 **Service request form** — With validation via Zod + react-hook-form
- 💬 **WhatsApp integration** — Direct contact button

## 🗂️ Project Structure

```
src/
├── assets/                  # Images (hero, students, visa docs)
├── components/
│   ├── site/                # Page sections
│   │   ├── Navbar.tsx       # Navigation with lang + theme toggles
│   │   ├── Hero.tsx         # Hero section with Paris background
│   │   ├── About.tsx        # About WR DEMARCHE
│   │   ├── Services.tsx     # Service cards with pricing
│   │   ├── WhyUs.tsx        # Why choose us grid
│   │   ├── Testimonials.tsx # Student testimonials
│   │   ├── Contact.tsx      # Contact section + footer
│   │   └── ServiceFormDialog.tsx  # Service request modal
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── i18n.tsx             # FR/EN translation context
│   └── theme.tsx            # Dark/light mode context
├── routes/
│   ├── __root.tsx           # App shell
│   └── index.tsx            # Home page
└── styles.css               # Global styles + dark mode tokens
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/AbderaoufHammouda/wr-demarches-platform.git
cd wr-demarches-platform

# Install dependencies
npm install --legacy-peer-deps

# Start the dev server
npm run dev
```

The app will be available at **http://localhost:8080**

### Build for production

```bash
npm run build
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript 5.8** | Type safety |
| **Vite 7** | Build tool & dev server |
| **TanStack Router** | File-based routing |
| **TanStack Query** | Server state management |
| **Tailwind CSS 4** | Utility-first styling |
| **shadcn/ui** | Accessible UI components |
| **Zod** | Schema validation |
| **Sonner** | Toast notifications |
| **Lucide React** | Icon library |

## 🌐 Services Offered

| Service | Price |
|---|---|
| Campus France Full Support | 16,000 DA |
| TCF Appointment Booking | 2,000 DA |

## 📄 License

All rights reserved © 2026 WR DEMARCHE
