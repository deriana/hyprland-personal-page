# deryana.dev — Hyprland Portfolio & Interactive Workspace

Personal portfolio and interactive desktop/mobile workspace for **Deryana Maruf** (Backend Developer & DevOps Engineer), combining a clean monochrome editorial landing page with a live Hyprland-inspired OS environment.

## Features

### Landing Portfolio (`SimplePortfolioView`)
- **Custom Terminal Intro Loader**: Minimalist `> Deryana` typing intro with blinking block cursor (`TerminalIntroLoader.tsx`).
- **Editorial Hero & Interactive Avatar**: `Syne` display typography, multi-language `"Hello, World!"` snippet animation, single-click photo preview modal, double-click 3D flip easter egg (real photo ↔ anime avatar), and a **Download CV** modal with print/PDF export.
- **Interactive Workspace Preview**: Live 1:1 miniature preview of the active Hyprland desktop (on desktop/tablet) or `MobileShell` (on mobile) synced with the current Light/Dark mode and wallpaper theme, with fullscreen expand/collapse transitions.
- **Specializations, Projects & Experience**: Bento capability cards, paginated engineering showcase (4 per page) with detail modal, skills matrix, career timeline, and contact section.
- **Responsive Floating Navbar**: Custom `D>_` geometric brand mark (`public/favicon.svg`), Light/Dark mode toggle, and floating mobile navigation drawer.

### Interactive Hyprland OS (`App.tsx`, `TopBar.tsx`, `DesktopWidgets.tsx`)
- **Window Manager & Workspaces**: Draggable, resizable, minimizable, and maximizable app windows (`Terminal`, `Files`, `About`, `Projects`, `Resume`, `Contact`) with multi-workspace switching and `Ctrl+K` Rofi-style `AppLauncher`.
- **Floating Waybar & Bottom Dock**: Unified `Apps` + Music player pill, center clock/calendar, quick-action icons with custom glass tooltips (`Terminal`, `Files`, `Launcher`, `Widgets`, `Wallpaper`, `Exit OS`, `Light/Dark`, `Guide`), and auto-hiding bottom dock.
- **Live Theme & Media**: Wallpaper picker with dynamic 5-swatch palette extraction (`extractPalette.ts`), Light/Dark mode sync, interactive YouTube music player + Cava visualizer, and live weather widget.
- **Mobile Shell (`MobileShell.tsx`)**: Dedicated smartphone layout featuring a Dynamic Island music pill (`DynamicIslandMusic.tsx`), hero clock, widgets, social links, compact palette bar, and floating bottom dock.

## Tech Stack

- **Framework**: React 19, TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4, custom glassmorphism & CSS variables
- **Icons & Fonts**: `lucide-react`, `Syne`, `Plus Jakarta Sans`, `JetBrains Mono`
- **Linting**: Oxlint

## Project Structure

```text
public/
  favicon.svg                 # D>_ SVG brand favicon
  profile-opt.webp            # Profile avatar photo
  portfolio_photos/           # Project banner assets
src/
  App.tsx                     # Root state, window manager, Hyprland dock & transitions
  index.css                   # Global styles, glass surfaces, typography classes
  data/
    portfolio.ts              # Profile, projects, experiences, and skill groups
    themes.ts                 # Built-in Hyprland color palettes
  components/
    TerminalIntroLoader.tsx   # Custom terminal typing intro screen
    SimplePortfolioView.tsx   # Landing portfolio, CV modal, and workspace preview
    TopBar.tsx                # Floating Waybar with custom tooltips and guide popover
    DesktopWidgets.tsx        # Desktop profile, palette, weather, and social widgets
    MobileShell.tsx           # Mobile OS interface
    mobile/
      DynamicIslandMusic.tsx  # Expandable Dynamic Island music controller
    apps/
      PortfolioApps.tsx       # About, Projects, Resume, and Contact apps
      TerminalApp.tsx         # Interactive terminal shell
      FileManagerApp.tsx      # File explorer app
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

## Contact

- **GitHub**: [github.com/deriana](https://github.com/deriana)
- **LinkedIn**: [linkedin.com/in/deryana-ma-ruf-00b926292](https://linkedin.com/in/deryana-ma-ruf-00b926292)
- **Hugging Face**: [huggingface.co/deriana](https://huggingface.co/deriana)
- **Email**: [deryana.maruf@gmail.com](mailto:deryana.maruf@gmail.com)
