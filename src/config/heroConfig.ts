// Icon names as strings (serializable)
export type IconName =
  | "Wifi"
  | "ShieldCheck"
  | "Headphones"
  | "Network"
  | "Gauge"
  | "Users"
  | "Building2"
  | "MapPin"
  | "Phone"
  | "Camera"
  | "Lock"
  | "Switch"
  | "Antenna"
  | "Settings"
  | "Heart"
  | "Search"
  | "ArrowRight"
  | "Home"
  | "Zap"
  | "ChevronRight";

export interface HeroFeature {
  icon: IconName; // ✅ String instead of component
  title: string;
  description: string;
}

export interface HeroStat {
  icon: IconName; // ✅ String instead of component
  value: string;
  label: string;
}

export interface HeroConfig {
  page: string;
  label: string;
  headingLine1: string;
  headingLine2Start?: string;
  headingLine2Highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  showRedCircle?: boolean;
  showPlatform?: boolean;
  platformColor?: "dark" | "light";
  features?: HeroFeature[];
  featuresBottom?: HeroFeature[];
  featuresCoverage?: HeroFeature[];
  stats?: HeroStat[];
  showSearch?: boolean;
  searchPlaceholder?: string;
  showBreadcrumbs?: boolean;
  breadcrumbLabel?: string;
  buttons?: boolean;
  buttonsAbout?: boolean;
  floatingCard?: boolean;
}

export const heroConfigs: Record<string, HeroConfig> = {
  home: {
    page: "home",
    label: "Fast. Reliable. Future-Ready",
    headingLine1: "Ultrafast Connectivity",
    headingLine2Start: "Built for ",
    headingLine2Highlight: "Business",
    description:
      "High-performance fiber internet and smart network solutions to keep your business always ahead.",
    image: "/images/home/hero1.png",
    imageAlt: "Fastnet BD Router",
    showRedCircle: true,
    showPlatform: true,
    platformColor: "dark",
    showBreadcrumbs: false,
    buttons: true,
    floatingCard: true,
    features: [
      { icon: "Wifi", title: "100% Fiber", description: "Pure Fiber Network" },
      {
        icon: "Zap",
        title: "99% Uptime",
        description: "Reliable Connection",
      },
      { icon: "Headphones", title: "24/7 Support", description: "Always Here" },
      {
        icon: "ShieldCheck",
        title: "Secure Network",
        description: "Enterprise Grade",
      },
    ],
  },

  services: {
    page: "services",
    label: "Our Services",
    headingLine1: "Smart Solutions.",
    headingLine2Start: "Stronger ",
    headingLine2Highlight: "Connections.",
    description:
      "From high-speed internet to advanced security, we provide everything your business needs to stay connected and ahead.",
    image: "/images/home/hero1.png",
    imageAlt: "Smart Solutions",
    showRedCircle: true,
    showPlatform: true,
    platformColor: "dark",
    showBreadcrumbs: true,
    breadcrumbLabel: "Services",
    featuresBottom: [
      {
        icon: "Wifi",
        title: "Blazing Fast",
        description: "Uninterrupted speed you can relay on.",
      },
      {
        icon: "ShieldCheck",
        title: "Secure & Reliable",
        description: "Enterprise-grade security for your peace of mind.",
      },
      {
        icon: "Headphones",
        title: "24/7 Support",
        description: "Always here when you need us.",
      },
      {
        icon: "Network",
        title: "Scalable Solutions",
        description: "Built to grow with your business.",
      },
    ],
  },

  products: {
    page: "products",
    label: "Our Products",
    headingLine1: "Smart Products for",
    headingLine2Highlight: "Smart Connectivity",
    description:
      "Explore our range of smart networking, security, communication and automation products designed for homes and businesses.",
    image: "/images/product/hero.png",
    imageAlt: "Smart Products",
    showRedCircle: true,
    showPlatform: true,
    platformColor: "light",
    showBreadcrumbs: true,
    breadcrumbLabel: "Products",
  },

  coverage: {
    page: "coverage",
    label: "Our Coverage",
    headingLine1: "Uttara Connected.",
    headingLine2Highlight: "Always Ahead.",
    description:
      "Fastnet is proud to deliver ultrafast internet across Uttara — empowering homes, businesses, and communities to stay ahead, every day.",
    image: "/images/coverage/hero.png",
    imageAlt: "Uttara Coverage Map",
    showRedCircle: false,
    showPlatform: false,
    showBreadcrumbs: true,
    breadcrumbLabel: "Coverage",
    showSearch: true,
    searchPlaceholder: "Enter your area, sector or road",
    featuresCoverage: [
      {
        icon: "Gauge",
        title: "Built for Uttara",
        description: "High-speed internet for homes & businesses.",
      },
      {
        icon: "Network",
        title: "Stronger Every Day",
        description: "Expanding network, better connectivity.",
      },
    ],
  },

  about: {
    page: "about",
    label: "About Us",
    headingLine1: "Connecting people",
    headingLine2Start: "Empowering ",
    headingLine2Highlight: "Progress.",
    description:
      "Fastnet is on a mission to deliver ultra-fast, reliable, and smart internet solutions that empower people and business acress Bangladesh.",
    image: "/images/about/hero.png",
    imageAlt: "About Fastnet BD",
    showRedCircle: true,
    showPlatform: true,
    platformColor: "dark",
    showBreadcrumbs: true,
    breadcrumbLabel: "About Us",
    buttonsAbout: true,
  },

  contact: {
    page: "contact",
    label: "Get In Touch",
    headingLine1: "We're Here to",
    headingLine2Start: "Help You ",
    headingLine2Highlight: "Connect.",
    description:
      "Have a question, need support? or want to work with us? Our team is always ready to assist you.",
    image: "/images/package/connect1.png",
    imageAlt: "Contact Fastnet BD",
    showRedCircle: true,
    showPlatform: false,
    showBreadcrumbs: true,
    breadcrumbLabel: "Contact",
    features: [
      { icon: "Phone", title: "Call Us", description: "09614 620 252" },
      {
        icon: "Headphones",
        title: "24/7 Support",
        description: "Always available",
      },
      { icon: "MapPin", title: "Visit Us", description: "Uttara, Dhaka" },
    ],
  },

  packages: {
    page: "packages",
    label: "Our Packages",
    headingLine1: "Choose the perfect",
    headingLine2Start: "Package for ",
    headingLine2Highlight: "Your business.",
    description:
      "Hight speed, reliable, and scalable internet solutions designed to keep your business connected and productive.",
    image: "/images/package/package-hero2.png",
    imageAlt: "Internet Packages",
    showRedCircle: true,
    showPlatform: true,
    platformColor: "dark",
    showBreadcrumbs: true,
    breadcrumbLabel: "Packages",
    features: [
      { icon: "Wifi", title: "100% Fiber", description: "Pure Fiber Network" },
      {
        icon: "Zap",
        title: "99% Uptime",
        description: "Reliable Connection",
      },
      { icon: "Headphones", title: "24/7 Support", description: "Always Here" },
      {
        icon: "ShieldCheck",
        title: "Secure Network",
        description: "Enterprise Grade",
      },
    ],
  },
};
