export type Locale = "en" | "vi";

export interface Dictionary {
  nav: {
    about: string;
    experience: string;
    projects: string;
    contact: string;
    skipToContent: string;
  };
  hero: {
    badge: string;
    greeting: string;
    headlineTop: string;
    headlineHighlight: string;
    headlineBottom: string;
    description: string;
    highlights: readonly string[];
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
    avatarAlt: string;
  };
  about: {
    title: string;
    heading: string;
    paragraphs: readonly string[];
    stackTitle: string;
    stats: readonly { value: string; label: string }[];
  };
  experience: {
    title: string;
    heading: string;
    description: string;
    current: string;
    highlightsLabel: string;
    educationTitle: string;
  };
  projects: {
    title: string;
    heading: string;
    description: string;
    liveDemo: string;
    sourceCode: string;
    internalNote: string;
  };
  contact: {
    title: string;
    heading: string;
    description: string;
    emailCta: string;
    socialHint: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
}

const en: Dictionary = {
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    skipToContent: "Skip to content",
  },
  hero: {
    badge: "Available for new opportunities",
    greeting: "Hi there, I'm",
    headlineTop: "I build",
    headlineHighlight: "high-performance",
    headlineBottom: "web experiences.",
    description:
      "A Front-End Developer based in Ho Chi Minh City who turns ideas into modern interfaces with Next.js, TypeScript and motion design. I obsess over the details — smooth animations, fast loads and pixel-perfect layouts.",
    highlights: [
      "⚛️ React & Next.js specialist",
      "🎨 Pixel-perfect UI",
      "⚡ Performance-first mindset",
    ],
    ctaPrimary: "View my work",
    ctaSecondary: "Get in touch",
    scrollHint: "Scroll to explore",
    avatarAlt: "Chibi developer character with headphones and a laptop",
  },
  about: {
    title: "About",
    heading: "Engineer at heart, designer in spirit",
    paragraphs: [
      "I specialize in building fast, accessible and visually polished web applications. My focus is the intersection of engineering rigor and delightful user experience.",
      "From design systems to micro-interactions, I care about the details that make a product feel alive — smooth animations, snappy performance and pixel-perfect layouts.",
    ],
    stackTitle: "Technologies I work with",
    stats: [
      { value: "4+", label: "Years building for production" },
      { value: "2.5k+", label: "Commits to live codebases" },
      { value: "15", label: "Shared packages maintained" },
    ],
  },
  experience: {
    title: "Experience",
    heading: "Where I've been building",
    description:
      "Front-end work on production systems — from Vietnam's on-demand logistics market to Web3 gaming.",
    current: "Current",
    highlightsLabel: "Selected work",
    educationTitle: "Education",
  },
  projects: {
    title: "Projects",
    heading: "Featured work",
    description:
      "Production front-ends I've built and maintained — architecture, tooling and interface work.",
    liveDemo: "Live site",
    sourceCode: "Source",
    internalNote: "Internal product — source not public",
  },
  contact: {
    title: "Contact",
    heading: "Let's build something together",
    description:
      "I'm always open to discussing new projects, creative ideas or opportunities. Drop me a line and I'll get back to you soon.",
    emailCta: "Say hello",
    socialHint: "Or find me on",
  },
  footer: {
    builtWith: "Built with Next.js, Tailwind CSS & Framer Motion",
    rights: "All rights reserved.",
  },
};

const vi: Dictionary = {
  nav: {
    about: "Giới thiệu",
    experience: "Kinh nghiệm",
    projects: "Dự án",
    contact: "Liên hệ",
    skipToContent: "Chuyển tới nội dung",
  },
  hero: {
    badge: "Sẵn sàng cho cơ hội mới",
    greeting: "Xin chào, tôi là",
    headlineTop: "Tôi xây dựng trải nghiệm web",
    headlineHighlight: "hiệu năng cao",
    headlineBottom: "và tinh tế.",
    description:
      "Front-End Developer tại TP. Hồ Chí Minh, biến ý tưởng thành giao diện hiện đại với Next.js, TypeScript và motion design. Tôi chăm chút từng chi tiết — animation mượt mà, tốc độ tải nhanh và layout chuẩn từng pixel.",
    highlights: [
      "⚛️ Chuyên React & Next.js",
      "🎨 UI chuẩn từng pixel",
      "⚡ Ưu tiên hiệu năng",
    ],
    ctaPrimary: "Xem dự án",
    ctaSecondary: "Liên hệ ngay",
    scrollHint: "Cuộn để khám phá",
    avatarAlt: "Nhân vật chibi developer đeo headphone và cầm laptop",
  },
  about: {
    title: "Giới thiệu",
    heading: "Trái tim kỹ sư, tâm hồn thiết kế",
    paragraphs: [
      "Tôi chuyên xây dựng các ứng dụng web nhanh, dễ tiếp cận và trau chuốt về mặt thị giác. Trọng tâm của tôi là giao điểm giữa kỹ thuật vững chắc và trải nghiệm người dùng thú vị.",
      "Từ design system đến micro-interaction, tôi quan tâm đến từng chi tiết khiến sản phẩm trở nên sống động — animation mượt mà, hiệu năng tối ưu và layout chuẩn từng pixel.",
    ],
    stackTitle: "Công nghệ tôi sử dụng",
    stats: [
      { value: "4+", label: "Năm làm sản phẩm production" },
      { value: "2.5k+", label: "Commit vào codebase thật" },
      { value: "15", label: "Package dùng chung đang duy trì" },
    ],
  },
  experience: {
    title: "Kinh nghiệm",
    heading: "Nơi tôi đang xây dựng sản phẩm",
    description:
      "Công việc front-end trên các hệ thống production — từ thị trường logistics on-demand Việt Nam đến Web3 gaming.",
    current: "Hiện tại",
    highlightsLabel: "Công việc tiêu biểu",
    educationTitle: "Học vấn",
  },
  projects: {
    title: "Dự án",
    heading: "Dự án nổi bật",
    description:
      "Các front-end production tôi đã xây dựng và duy trì — kiến trúc, tooling và giao diện.",
    liveDemo: "Xem website",
    sourceCode: "Mã nguồn",
    internalNote: "Sản phẩm nội bộ — mã nguồn không công khai",
  },
  contact: {
    title: "Liên hệ",
    heading: "Cùng nhau tạo nên điều gì đó",
    description:
      "Tôi luôn sẵn sàng trao đổi về dự án mới, ý tưởng sáng tạo hoặc cơ hội hợp tác. Hãy gửi tin nhắn và tôi sẽ phản hồi sớm nhất.",
    emailCta: "Gửi lời chào",
    socialHint: "Hoặc tìm tôi tại",
  },
  footer: {
    builtWith: "Xây dựng với Next.js, Tailwind CSS & Framer Motion",
    rights: "Bảo lưu mọi quyền.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, vi };

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "vi";
}
