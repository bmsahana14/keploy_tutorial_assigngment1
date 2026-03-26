# 🚀 Keploy Documentation Tutorial

A premium, interactive documentation portal for **Keploy** — the open-source, zero-code API testing platform. Built with **Next.js 14**, **MDX**, **Tailwind CSS**, and **Framer Motion**.

[![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black?logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff0055?logo=framer)](https://www.framer.com/motion/)
[![Keploy Stars](https://img.shields.io/github/stars/keploy/keploy?style=flat&logo=github&color=f97316)](https://github.com/keploy/keploy)

---

## ✨ Features

- 🎨 **Glassmorphism Design** — Premium dark/light theme with animated mesh backgrounds and dot-grid
- 📖 **MDX-Powered Content** — Write docs in Markdown, embed interactive React components
- 🧩 **Custom Components** — Terminal simulator, Architecture diagram, Callouts, Step timeline, Comparison table
- 🌗 **Dark / Light Mode** — Seamless theme switching via `next-themes`, with full contrast across all components
- 📊 **Animated Stats** — Live animated counters with real GitHub data (16,500+ stars, 2,193 forks)
- ⚡ **Framer Motion** — Scroll-triggered entrance animations, hover effects, micro-interactions
- 📱 **Fully Responsive** — Mobile, tablet, and desktop optimised

---

## 🖥️ Preview

| Section | Description |
|---|---|
| **Hero** | Animated title + HeroStats counter row |
| **Why Keploy** | 6-card feature grid |
| **Quickstart** | 5-step animated timeline (Install → Record → Test) |
| **Architecture** | Interactive Record/Replay mode toggle diagram |
| **Comparison** | Manual Mocking vs Keploy visual table |
| **Community** | GitHub + Slack cards |

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | App Router framework |
| [MDX](https://mdxjs.com/) | Markdown + JSX content authoring |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations & transitions |
| [Lucide React](https://lucide.dev/) | Icon library |
| [next-themes](https://github.com/pacocoursey/next-themes) | Dark/light mode provider |
| [Outfit (Google Font)](https://fonts.google.com/specimen/Outfit) | Primary typography |
| [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | Code block font |

---

## 📦 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd keploy-tutorial

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```
keploy-tutorial/
├── app/
│   ├── globals.css          # Design tokens, glassmorphism, animations
│   ├── layout.tsx           # Root layout — Nav, Footer, ThemeProvider
│   └── page.mdx             # Main tutorial content (MDX)
│
├── components/
│   ├── ArchitectureDiagram.tsx  # Interactive Record/Replay toggle diagram
│   ├── Callout.tsx              # Info / Warning / Success / Tip callout blocks
│   ├── ComparisonTable.tsx      # Manual Mocking vs Keploy visual table
│   ├── Features.tsx             # 6-card product feature grid
│   ├── HeroStats.tsx            # Animated stat counters (Stars, Forks, etc.)
│   ├── Providers.tsx            # next-themes ThemeProvider wrapper
│   ├── QuickstartSteps.tsx      # Used for alternate step rendering
│   ├── StatusBadge.tsx          # Glassmorphism metric badge
│   ├── Step.tsx                 # Single step card component
│   ├── StepContainer.tsx        # Animated timeline step with icon badge
│   ├── Terminal.tsx             # macOS-style CLI output simulator
│   ├── ThemeToggle.tsx          # Sun/Moon animated theme switcher
│   └── Timeline.tsx             # Timeline wrapper
│
├── mdx-components.tsx       # MDX component registry (maps MDX → React)
├── next.config.mjs          # Next.js + MDX configuration
├── tailwind.config.ts       # Tailwind theme + dark mode config
└── package.json
```

---

## 🧩 Custom MDX Components

Use these directly inside `page.mdx`:

```mdx
<Callout type="info" title="Note">Your message here</Callout>
<Callout type="warning" title="Warning">Watch out!</Callout>
<Callout type="success" title="Done">All good!</Callout>
<Callout type="tip" title="Pro Tip">Helpful hint.</Callout>

<StepContainer number={1} title="Step Title">
  Step content here...
</StepContainer>

<Terminal title="bash" lines={['$ keploy --version', 'keploy 2.x.x']} />

<ArchitectureDiagram />   <!-- Interactive Record/Replay toggle -->

<Features />              <!-- 6-card feature grid -->

<HeroStats />             <!-- Animated stats row -->

<ComparisonTable />       <!-- Manual Mock vs Keploy table -->
```

---

## 🎨 Design System

### Color Palette

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg` | `#ffffff` | `#060a14` | Page background |
| `--fg` | `#0f172a` | `#f1f5f9` | Primary text |
| `--accent` | `#f97316` | `#f97316` | Orange brand color |
| `--card` | `rgba(255,255,255,0.88)` | `rgba(15,23,42,0.7)` | Glass cards |

### Utility Classes (globals.css)

```css
.glass          /* Glassmorphism card */
.text-gradient  /* Orange gradient text */
.mesh-bg        /* Animated dot-grid + radial gradient background */
.box-glow-orange /* Hover glow effect on cards */
```

---

## 📡 Data Sources

All statistics shown in the HeroStats component are sourced from:

- **GitHub Stars & Forks** — [GitHub REST API](https://api.github.com/repos/keploy/keploy) (verified March 2026: 16,585 stars, 2,193 forks)
- **100% Deterministic** — Keploy's core design principle (YAML-based replay is always deterministic)
- **0 Code Changes** — Keploy uses eBPF kernel hooks; no SDK or code modification required

---

## 🌍 Keploy Links

| Resource | URL |
|---|---|
| 🌐 Website | [keploy.io](https://keploy.io) |
| 📚 Docs | [keploy.io/docs](https://keploy.io/docs) |
| 💻 GitHub | [github.com/keploy/keploy](https://github.com/keploy/keploy) |
| 💬 Slack | [keploy.io/slack](https://keploy.io/slack) |
| 🐦 Twitter | [@keploy_io](https://twitter.com/keploy_io) |

---

## 📄 License

This tutorial project is open for educational use.  
Keploy itself is licensed under the [Apache License 2.0](https://github.com/keploy/keploy/blob/main/LICENSE).

---

> Built with ❤️ using Next.js, MDX, and Tailwind CSS.
