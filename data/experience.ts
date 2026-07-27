import type { Locale } from "@/lib/i18n/dictionaries";

export interface ExperienceItem {
  id: string;
  company: string;
  role: Record<Locale, string>;
  /** Human-readable range, e.g. "Jun 2023 — Present". */
  period: Record<Locale, string>;
  location: string;
  /** One or two sentences on the company and the scope of the role. */
  summary: Record<Locale, string>;
  /** Concrete, verifiable contributions. */
  highlights: Record<Locale, readonly string[]>;
  tech: readonly string[];
  /** Marks the current position. */
  current?: boolean;
}

export interface EducationItem {
  id: string;
  school: string;
  /** Degree or field of study. */
  credential: Record<Locale, string>;
  period: string;
}

export const education: readonly EducationItem[] = [
  {
    id: "tran-dai-nghia",
    school: "Tran Dai Nghia University",
    credential: {
      en: "Information Technology",
      vi: "Công nghệ thông tin",
    },
    period: "2016 — 2018",
  },
] as const;

export const experience: readonly ExperienceItem[] = [
  {
    id: "ahamove",
    company: "Ahamove",
    role: {
      en: "Front-End Developer",
      vi: "Front-End Developer",
    },
    period: {
      en: "Jun 2023 — Present",
      vi: "06/2023 — Hiện tại",
    },
    location: "Ho Chi Minh City, Vietnam",
    summary: {
      en: "Ahamove is one of Vietnam's largest on-demand delivery and logistics platforms. Over three years I've worked across every layer of its web front-end — the legacy Vue monolith, the shared component platform extracted from it, the Next.js rewrite of the customer product, and the micro-frontend architecture replacing it.",
      vi: "Ahamove là một trong những nền tảng giao hàng và logistics on-demand lớn nhất Việt Nam. Trong hơn ba năm, tôi làm việc ở mọi tầng của front-end — từ monolith Vue cũ, nền tảng component được tách ra từ đó, bản viết lại Next.js cho sản phẩm khách hàng, đến kiến trúc micro-frontend đang thay thế nó.",
    },
    highlights: {
      en: [
        "Led the front-end migration path off an 11-year-old Vue 2 monolith — 1,260 commits into a codebase that compiles into four separate products (driver, partner, sender, carrier) — without a big-bang cutover.",
        "Primary author of the Next.js 14 rewrite of the customer booking product: 858 of its 1,598 commits, covering bike, truck, house-moving and nationwide services, multi-stop route optimisation and the B2B business-account area.",
        "Founded the micro-frontend platform that supersedes it — wrote the initial commit and the authentication remote — a Module Federation shell on TanStack Start where remotes deploy independently while sharing React, routing and state as singletons.",
        "Shipped a route-level dark launch: a server middleware that reads Firebase Remote Config to decide, per path, whether a request goes to the new stack or falls back to the previous one — fail-open by design and unit-tested.",
        "Wrote a Next.js compatibility layer (next-intl, next/navigation, next/link, next/dynamic) so roughly 800 ported files ran unchanged on Vite instead of being rewritten.",
        "Contributed 302 commits to the shared platform monorepo behind every Ahamove web client: 15 packages covering design tokens, icons, UI primitives, map and auth React libraries, address autocomplete and API wrappers — several published to public npm.",
        "Raised the testing bar on the new platform: 94 co-located unit suites plus 19 Playwright specs that run against built Module Federation output rather than a dev server, including cross-remote CSS isolation.",
      ],
      vi: [
        "Dẫn dắt lộ trình migrate front-end khỏi monolith Vue 2 đã 11 năm tuổi — 1.260 commit vào codebase biên dịch ra bốn sản phẩm riêng (tài xế, đối tác, người gửi, nhà xe) — mà không cần cắt chuyển đột ngột.",
        "Tác giả chính của bản viết lại Next.js 14 cho sản phẩm đặt đơn: 858 trong 1.598 commit, bao phủ dịch vụ xe máy, xe tải, chuyển nhà, giao liên tỉnh, tối ưu lộ trình nhiều điểm và khu vực tài khoản doanh nghiệp.",
        "Khởi tạo nền tảng micro-frontend thay thế nó — viết commit đầu tiên và remote xác thực — một shell Module Federation trên TanStack Start, nơi các remote deploy độc lập nhưng vẫn chia sẻ React, routing và state dưới dạng singleton.",
        "Triển khai dark launch theo từng route: middleware phía server đọc Firebase Remote Config để quyết định mỗi đường dẫn đi vào stack mới hay quay về stack cũ — thiết kế fail-open và có unit test.",
        "Viết lớp tương thích Next.js (next-intl, next/navigation, next/link, next/dynamic) để khoảng 800 file được port chạy nguyên trạng trên Vite thay vì phải viết lại.",
        "Đóng góp 302 commit vào monorepo nền tảng dùng chung cho mọi web client của Ahamove: 15 package gồm design token, icon, UI primitive, thư viện React cho map và auth, address autocomplete và API wrapper — một số được publish lên npm công khai.",
        "Nâng chuẩn kiểm thử cho nền tảng mới: 94 bộ unit test đặt cạnh source cùng 19 spec Playwright chạy trên bản build Module Federation thật thay vì dev server, bao gồm kiểm tra cô lập CSS giữa các remote.",
      ],
    },
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Vite",
      "Module Federation",
      "TanStack Start",
      "Turborepo",
      "Zustand",
      "TanStack Query",
      "Tailwind CSS",
      "Mapbox GL",
      "Playwright",
    ],
    current: true,
  },
  {
    id: "vgames",
    company: "Vgames Studio",
    role: {
      en: "Web3 / Blockchain Front-End Developer",
      vi: "Web3 / Blockchain Front-End Developer",
    },
    period: {
      en: "2022 — 2023",
      vi: "2022 — 2023",
    },
    location: "Ho Chi Minh City, Vietnam",
    summary: {
      en: "Vgames Studio is a mobile game studio in Ho Chi Minh City and Singapore with over 50 million downloads across its titles. I led the front-end of the Web3 dapp for Heroes TD, its blockchain tower-defense game.",
      vi: "Vgames Studio là studio game mobile tại TP. Hồ Chí Minh và Singapore với hơn 50 triệu lượt tải. Tôi phụ trách chính front-end của dapp Web3 cho Heroes TD — tựa game thủ thành trên blockchain của studio.",
    },
    highlights: {
      en: [
        "Built most of the dapp front-end: roughly 1,600 TypeScript files across 55 feature modules.",
        "Shipped the DeFi surface — token swap, liquidity pools, yield farms, IDO, vesting, lottery, predictions and trading competitions — extending the Uniswap V2 / PancakeSwap architecture.",
        "Built the GameFi surface the game actually needed: hero NFT marketplace, blind and mystery boxes, guilds, staking pools, a referral programme and five separate leaderboards.",
        "Wired wallet connectivity through web3-react — MetaMask, WalletConnect and Binance Chain Wallet — with on-chain reads and writes via ethers.js against 159 contract ABI definitions on BNB Chain.",
        "Managed multi-language delivery through Crowdin and shipped via GitLab CI.",
      ],
      vi: [
        "Xây phần lớn front-end của dapp: khoảng 1.600 file TypeScript trên 55 module tính năng.",
        "Hoàn thiện mảng DeFi — swap token, liquidity pool, yield farm, IDO, vesting, xổ số, predictions và trading competition — mở rộng từ kiến trúc Uniswap V2 / PancakeSwap.",
        "Xây mảng GameFi riêng cho game: marketplace NFT tướng, blind box và mystery box, guild, staking pool, chương trình giới thiệu và năm loại bảng xếp hạng.",
        "Kết nối ví qua web3-react — MetaMask, WalletConnect, Binance Chain Wallet — đọc/ghi on-chain bằng ethers.js với 159 định nghĩa ABI hợp đồng trên BNB Chain.",
        "Quản lý đa ngôn ngữ qua Crowdin và phát hành qua GitLab CI.",
      ],
    },
    tech: [
      "React",
      "TypeScript",
      "ethers.js",
      "web3-react",
      "BNB Chain",
      "Redux Toolkit",
      "GraphQL",
      "Chakra UI",
    ],
  },
] as const;
