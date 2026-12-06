<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/graduation-cap.svg" width="80" height="80" alt="AssignmentBros Logo" />

  <h1 align="center">AssignmentBros</h1>

  <p align="center">
    A fast, responsive Next.js frontend for an academic assignment help service.
    <br />
    <br />
    <a href="https://github.com/bigyancodes/AssignmentBros/issues">Report Bug</a>
    ·
    <a href="https://github.com/bigyancodes/AssignmentBros/issues">Request Feature</a>
  </p>
</div>

## About The Project

**AssignmentBros** is a responsive Next.js App Router application designed for students seeking academic support worldwide. It combines GSAP scroll reveals, Rive and Lottie interactive graphics, a quick quote builder, and structured SEO metadata in a clean emerald-and-slate design system.

### Key Features

* **Responsive Mobile-First Layout**: Tuned across phones, tablets, laptops, and large monitors with a snap-scrolling country tab bar and accessible mobile navigation drawer.
* **Interactive Quote Brief Builder**: Lets students select service, level, deadline, and referencing style to prefill a WhatsApp inquiry in seconds.
* **Interactive Graphics**: Uses **Rive** and lazy-loaded **Lottie** animations that automatically respect `prefers-reduced-motion`.
* **Worldwide University Hub**: Tabbed region guide covering Australia, Nepal, UK, US, Europe, and Middle East & Asia with optimized `next/image` flags.
* **Complete Landing Sections & Legal Routes**: Includes Hero, Trust Bar, Services, How It Works, Worldwide Hub, Quick Quote, Reviews, FAQ Accordion, Contact Form, custom 404, and `/privacy`, `/terms`, `/refund` pages.
* **SEO & Structured Data**: Generates `Organization`, `EducationalOrganization`, `FAQPage`, and `WebSite` JSON-LD schemas synced directly from shared data modules, plus `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.

### Built With

* [![Next.js][Next.js]][Next-url]
* [![React][React.js]][React-url]
* [![Tailwind CSS][Tailwind-css]][Tailwind-url]
* [![GSAP][GSAP-badge]][GSAP-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]

## Getting Started

### Prerequisites

* Node.js 20+ (see `.nvmrc`)

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/bigyancodes/AssignmentBros.git
   ```
2. Navigate to the frontend directory and install packages:
   ```sh
   cd AssignmentBros/frontend
   npm ci
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

### Verification Commands

```sh
npm run lint       # ESLint check
npm run typecheck  # TypeScript check
npm run build      # Production build
```

## Project Structure

```text
frontend/
├── public/
│   ├── animations/          # Rive (.riv) and Lottie (.json) assets
│   └── og-image.png         # OpenGraph share preview
└── src/
    ├── app/                 # Next.js App Router pages, layout, sitemap, robots, manifest
    ├── components/
    │   ├── sections/        # Landing page sections (Hero, Services, HowItWorks, Reviews, Faq, etc.)
    │   └── ui/              # Shared UI primitives (Spinner, SectionBadge, SectionHeading, WhatsAppIcon)
    ├── config/              # Central siteConfig (brand, contact, WhatsApp helper)
    ├── data/                # Structured content (services, countries, process, quote, reviews, faq)
    └── hooks/               # Custom React hooks (useReducedMotion)
```

## Design System

- **Primary Colors**: Crisp White (`#FFFFFF`), Slate Gray-900 (`#111827`) & Emerald (`#10B981` / `#059669`)
- **Typography**: Inter via `next/font/google`
- **Styling**: Tailwind CSS v4 with a `.glass-panel` utility and accessible focus rings

## License

Distributed under the MIT License. See [LICENSE](./LICENSE) for more information.

## Acknowledgments

* [Lucide React](https://lucide.dev/) for icons.
* [GSAP](https://gsap.com/) for scroll animations.
* [Rive](https://rive.app/) & [LottieFiles](https://lottiefiles.com/) for interactive vector animations.

[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[Tailwind-css]: https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[GSAP-badge]: https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white
[GSAP-url]: https://gsap.com/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
