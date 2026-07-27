import type { Locale } from "@/lib/i18n/dictionaries";

export type ProjectSize = "large" | "small";

export interface Project {
  id: string;
  title: string;
  /** Company or context the work was done in. */
  org?: string;
  /** Short, verifiable statement of ownership, e.g. commit share. */
  role?: Record<Locale, string>;
  description: Record<Locale, string>;
  tags: readonly string[];
  demoUrl?: string;
  repoUrl?: string;
  /** Closed-source work project: renders a note instead of link affordances. */
  internal?: boolean;
  /** Controls the cell footprint inside the bento grid. */
  size: ProjectSize;
  /** Tailwind gradient classes for the card's visual header. */
  gradient: string;
  /** Accent color pair driving the laser border, as CSS color values. */
  laserColors: readonly [string, string];
}

/**
 * Production work, newest first. Large tiles span 2 of the 3 bento columns and
 * small tiles 1, so the current mix fills exactly two rows.
 */
export const projects: readonly Project[] = [
  {
    id: "mfe-platform",
    title: "Micro-Frontend Platform",
    org: "Ahamove",
    role: {
      en: "Founded the repo · 93 of 270 commits",
      vi: "Người khởi tạo repo · 93/270 commit",
    },
    description: {
      en: "The architecture replacing Ahamove's customer web product. A Module Federation shell on TanStack Start composes independently deployable remotes — auth, warehouse — that share React, routing and state as singletons across 53 routes. I opened the repo and built the auth remote, a three-tier Zustand strategy so host and remotes never clash over singletons, a framework-agnostic event bus over CustomEvent so non-React remotes can subscribe, and a Next.js compatibility layer that let ~800 ported files run unchanged on Vite.",
      vi: "Kiến trúc đang thay thế sản phẩm web khách hàng của Ahamove. Shell Module Federation trên TanStack Start ghép các remote deploy độc lập — auth, warehouse — chia sẻ React, routing và state dưới dạng singleton trên 53 route. Tôi khởi tạo repo và xây remote auth, chiến lược Zustand 3 tầng để host và remote không tranh chấp singleton, event bus không phụ thuộc framework qua CustomEvent để remote non-React cũng nhận được event, cùng lớp tương thích Next.js giúp ~800 file port sang chạy nguyên trạng trên Vite.",
    },
    tags: [
      "React 18",
      "TanStack Start",
      "Vite 7",
      "Module Federation",
      "TypeScript",
      "Zustand",
      "Turborepo",
      "Playwright",
    ],
    demoUrl: "https://app.ahamove.com",
    internal: true,
    size: "large",
    gradient: "from-cyan-500/20 via-sky-500/10 to-transparent",
    laserColors: ["#22d3ee", "#818cf8"],
  },
  {
    id: "shared-platform",
    title: "Shared Front-End Platform",
    org: "Ahamove",
    role: {
      en: "302 commits · 3rd of 17 contributors",
      vi: "302 commit · thứ 3 trong 17 người",
    },
    description: {
      en: "The Turborepo monorepo every Ahamove web client is built on: 15 packages spanning design tokens, icons, UI primitives, map and auth React libraries, address autocomplete, API wrappers and shared ESLint/TS/Tailwind configs — several released to public npm via Changesets — plus the identity and shipment-tracking apps.",
      vi: "Monorepo Turborepo mà mọi web client của Ahamove dựa trên: 15 package gồm design token, icon, UI primitive, thư viện React cho map và auth, address autocomplete, API wrapper và config ESLint/TS/Tailwind dùng chung — một số phát hành lên npm công khai qua Changesets — cùng hai app định danh và tra cứu đơn.",
    },
    tags: ["Turborepo", "pnpm", "Next.js", "Changesets", "Vitest", "Mapbox GL"],
    demoUrl: "https://www.npmjs.com/search?q=%40ahamove",
    internal: true,
    size: "small",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    laserColors: ["#34d399", "#22d3ee"],
  },
  {
    id: "booking",
    title: "Delivery Booking App",
    org: "Ahamove",
    role: {
      en: "Primary author · 858 of 1,598 commits",
      vi: "Tác giả chính · 858/1.598 commit",
    },
    description: {
      en: "The customer-facing booking product, rewritten in Next.js 14: address autocomplete and map pinning, package details, live pricing, checkout and order tracking across bike, truck, house-moving and nationwide services — plus multi-stop route optimisation, loyalty, subscriptions and a B2B business-account area. 32 pages and 14 feature domains, fully bilingual across ~2,000 translation keys.",
      vi: "Sản phẩm đặt đơn cho khách hàng, viết lại bằng Next.js 14: autocomplete địa chỉ và ghim bản đồ, chi tiết hàng hoá, tính giá real-time, thanh toán và theo dõi đơn cho dịch vụ xe máy, xe tải, chuyển nhà, liên tỉnh — cùng tối ưu lộ trình nhiều điểm, loyalty, subscription và khu vực tài khoản doanh nghiệp. 32 trang, 14 nhóm tính năng, song ngữ hoàn toàn với khoảng 2.000 khoá dịch.",
    },
    tags: [
      "Next.js 14",
      "TypeScript",
      "Mapbox GL",
      "TanStack Query",
      "next-intl",
      "Zustand",
      "React Hook Form",
      "Sentry",
    ],
    demoUrl: "https://app.ahamove.com",
    internal: true,
    size: "large",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    laserColors: ["#a78bfa", "#f472b6"],
  },
  {
    id: "legacy-monolith",
    title: "Legacy Platform & Migration",
    org: "Ahamove",
    role: {
      en: "1,260 commits · 5th of 20+ contributors",
      vi: "1.260 commit · thứ 5 trong hơn 20 người",
    },
    description: {
      en: "The 11-year-old Vue 2 codebase that compiles into four products — driver, partner, sender and carrier portals — with route optimisation over Leaflet and Mapbox, web workers keeping heavy tables and Graph API calls off the main thread, and offline-first drafts in IndexedDB. My work here was as much about carving pieces out for the new platform as adding to it.",
      vi: "Codebase Vue 2 đã 11 năm, biên dịch ra bốn sản phẩm — cổng tài xế, đối tác, người gửi và nhà xe — với tối ưu lộ trình trên Leaflet và Mapbox, web worker giữ các bảng nặng và lệnh gọi Graph API khỏi main thread, cùng bản nháp offline-first trong IndexedDB. Việc của tôi ở đây vừa là phát triển thêm, vừa là tách dần từng phần ra cho nền tảng mới.",
    },
    tags: ["Vue 2", "Vuex", "Leaflet", "Mapbox GL", "Web Workers", "Turf.js"],
    demoUrl: "https://app.ahamove.com",
    internal: true,
    size: "small",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    laserColors: ["#fbbf24", "#f472b6"],
  },
  {
    id: "careers",
    title: "Careers Portal",
    org: "Ahamove",
    description: {
      en: "The public recruitment site: job listings filtered by location, employment type and field, job detail with hiring roadmap, and applications with CV upload and dynamically generated screening questions. Built on the newest generation of the stack — React 19, Tailwind 4, Zod 4 — with a build-time sitemap that pulls live openings from the ATS, and a custom SSR server with tiered cache headers.",
      vi: "Trang tuyển dụng công khai: danh sách việc làm lọc theo địa điểm, hình thức và lĩnh vực, trang chi tiết kèm lộ trình tuyển dụng, và form ứng tuyển có tải CV cùng câu hỏi sàng lọc sinh động. Xây trên thế hệ stack mới nhất — React 19, Tailwind 4, Zod 4 — với sitemap tạo lúc build lấy tin tuyển dụng trực tiếp từ ATS, và SSR server tự viết có cache header phân tầng.",
    },
    tags: [
      "React 19",
      "TanStack Start",
      "Vite 8",
      "Tailwind CSS 4",
      "Zod 4",
      "i18next",
    ],
    demoUrl: "https://careers.ahamove.com",
    internal: true,
    size: "small",
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    laserColors: ["#fb7185", "#a78bfa"],
  },
  {
    id: "heroestd-dapp",
    title: "Heroes TD Web3 Dapp",
    org: "Vgames Studio",
    role: {
      en: "Lead front-end · built most of the dapp",
      vi: "Front-end chính · xây phần lớn dapp",
    },
    description: {
      en: "The Web3 companion to Heroes TD, a blockchain tower-defense game. Two surfaces in one app: DeFi — token swap, liquidity pools, yield farms, IDO, vesting, lottery, predictions and trading competitions on top of the Uniswap V2 architecture — and GameFi — hero NFT marketplace, blind and mystery boxes, guilds, staking pools, referrals and five leaderboards. Around 1,600 TypeScript files across 55 feature modules, reading and writing 159 contract ABIs on BNB Chain through MetaMask, WalletConnect and Binance Chain Wallet.",
      vi: "Dapp Web3 đi kèm Heroes TD — tựa game thủ thành trên blockchain. Hai mảng trong một ứng dụng: DeFi — swap token, liquidity pool, yield farm, IDO, vesting, xổ số, predictions và trading competition dựng trên kiến trúc Uniswap V2 — và GameFi — marketplace NFT tướng, blind box và mystery box, guild, staking pool, giới thiệu bạn bè và năm bảng xếp hạng. Khoảng 1.600 file TypeScript trên 55 module, đọc ghi 159 ABI hợp đồng trên BNB Chain qua MetaMask, WalletConnect và Binance Chain Wallet.",
    },
    tags: [
      "React",
      "TypeScript",
      "ethers.js",
      "web3-react",
      "BNB Chain",
      "Redux Toolkit",
      "GraphQL",
      "Chakra UI",
    ],
    demoUrl: "https://dapp.heroestd.io",
    internal: true,
    size: "large",
    gradient: "from-indigo-500/20 via-blue-500/10 to-transparent",
    laserColors: ["#818cf8", "#22d3ee"],
  },
] as const;
