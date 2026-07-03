import type { Locale } from "@/lib/i18n/dictionaries";

export type ProjectSize = "large" | "small";

export interface Project {
  id: string;
  title: string;
  description: Record<Locale, string>;
  tags: readonly string[];
  demoUrl?: string;
  repoUrl?: string;
  /** Controls the cell footprint inside the bento grid. */
  size: ProjectSize;
  /** Tailwind gradient classes for the card's visual header. */
  gradient: string;
  /** Accent color pair driving the laser border, as CSS color values. */
  laserColors: readonly [string, string];
}

/**
 * Sample project data — replace with your real projects.
 * Keep 2 "large" items for a balanced 3-column bento layout.
 */
export const projects: readonly Project[] = [
  {
    id: "nova-dashboard",
    title: "Nova Analytics Dashboard",
    description: {
      en: "Real-time analytics platform with interactive charts, live data streaming and a fully customizable widget system serving 10k+ daily users.",
      vi: "Nền tảng phân tích thời gian thực với biểu đồ tương tác, dữ liệu streaming và hệ thống widget tùy biến phục vụ hơn 10k người dùng mỗi ngày.",
    },
    tags: ["Next.js", "TypeScript", "WebSocket", "Recharts"],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/nova-dashboard",
    size: "large",
    gradient: "from-cyan-500/20 via-sky-500/10 to-transparent",
    laserColors: ["#22d3ee", "#818cf8"],
  },
  {
    id: "pulse-commerce",
    title: "Pulse Commerce",
    description: {
      en: "Headless e-commerce storefront with sub-second page loads, optimistic cart updates and Stripe checkout.",
      vi: "Storefront thương mại điện tử headless với tốc độ tải dưới 1 giây, giỏ hàng optimistic update và thanh toán Stripe.",
    },
    tags: ["Next.js", "Tailwind", "Stripe"],
    demoUrl: "https://example.com",
    size: "small",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    laserColors: ["#a78bfa", "#f472b6"],
  },
  {
    id: "orbit-ui",
    title: "Orbit UI Kit",
    description: {
      en: "Open-source React component library with 40+ accessible components, theming and full keyboard navigation.",
      vi: "Thư viện component React mã nguồn mở với hơn 40 component chuẩn accessibility, hỗ trợ theme và điều hướng bàn phím.",
    },
    tags: ["React", "Radix UI", "Storybook"],
    repoUrl: "https://github.com/your-username/orbit-ui",
    size: "small",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    laserColors: ["#34d399", "#22d3ee"],
  },
  {
    id: "flux-chat",
    title: "Flux AI Chat",
    description: {
      en: "Streaming AI chat interface with markdown rendering, code highlighting, conversation history and a plugin system for custom tools.",
      vi: "Giao diện chat AI streaming với render markdown, highlight code, lịch sử hội thoại và hệ thống plugin cho công cụ tùy chỉnh.",
    },
    tags: ["React", "Vercel AI SDK", "tRPC", "PostgreSQL"],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/flux-chat",
    size: "large",
    gradient: "from-fuchsia-500/20 via-pink-500/10 to-transparent",
    laserColors: ["#e879f9", "#22d3ee"],
  },
  {
    id: "atlas-travel",
    title: "Atlas Travel Planner",
    description: {
      en: "Collaborative trip planning app with interactive maps, drag-and-drop itineraries and offline support.",
      vi: "Ứng dụng lập kế hoạch du lịch cộng tác với bản đồ tương tác, kéo thả lịch trình và hỗ trợ offline.",
    },
    tags: ["Next.js", "Mapbox", "PWA"],
    demoUrl: "https://example.com",
    size: "small",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    laserColors: ["#fbbf24", "#f472b6"],
  },
  {
    id: "sync-notes",
    title: "SyncNotes",
    description: {
      en: "Local-first markdown notes with real-time sync, end-to-end encryption and a command palette.",
      vi: "Ứng dụng ghi chú markdown local-first với đồng bộ thời gian thực, mã hóa đầu cuối và command palette.",
    },
    tags: ["React", "CRDT", "IndexedDB"],
    repoUrl: "https://github.com/your-username/sync-notes",
    size: "small",
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    laserColors: ["#60a5fa", "#a78bfa"],
  },
] as const;
