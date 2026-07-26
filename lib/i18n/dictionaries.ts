export type Locale = "en" | "vi";

export interface Dictionary {
  nav: {
    about: string;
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
  projects: {
    title: string;
    heading: string;
    description: string;
    liveDemo: string;
    sourceCode: string;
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
      { value: "3+", label: "Years of experience" },
      { value: "20+", label: "Projects shipped" },
      { value: "100%", label: "Passion for craft" },
    ],
  },
  projects: {
    title: "Projects",
    heading: "Featured work",
    description:
      "A selection of projects that showcase my approach to building modern web products.",
    liveDemo: "Live demo",
    sourceCode: "Source",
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
      { value: "3+", label: "Năm kinh nghiệm" },
      { value: "20+", label: "Dự án hoàn thành" },
      { value: "100%", label: "Đam mê với nghề" },
    ],
  },
  projects: {
    title: "Dự án",
    heading: "Dự án nổi bật",
    description:
      "Tuyển chọn những dự án thể hiện cách tôi xây dựng sản phẩm web hiện đại.",
    liveDemo: "Xem demo",
    sourceCode: "Mã nguồn",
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
