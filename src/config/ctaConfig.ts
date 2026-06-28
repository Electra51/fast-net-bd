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
export interface CTABannerConfig {
  icon?: IconName; // ✅ String, NOT component
  title: string;
  description?: string;
  buttonText: string;
  buttonHref: string;
  variant?: "red" | "dark" | "gradient";
  layout?: "left" | "center";
  backgroundImage?: string;
  showGlow?: boolean;
}

export const ctaConfigs: Record<string, CTABannerConfig> = {
  home: {
    icon: "Building2",
    title: "Ready to Power Your Business with Ultrafast Connectivity?",
    description:
      "Let's build a stronger, smarter, and connected future together.",
    buttonText: "Get Connected Now",
    buttonHref: "/contact",
    variant: "red",
    layout: "left",
    backgroundImage: "/images/home/last-cover1.png",
  },

  services: {
    icon: "Headphones",
    title: "Experience UltraFast Internet in Uttara",
    description:
      "Seamless connectivity for work, entertainment, and everything in between.",
    buttonText: "Get Started Now",
    buttonHref: "/contact",
    variant: "dark",
    layout: "left",
    backgroundImage: "/images/home/last-cover1.png",
  },

  products: {
    icon: "Users",
    title: "Have a Project in Mind?",
    description: "Let's connect and build something great together.",
    buttonText: "Get Started Today",
    buttonHref: "/contact",
    variant: "red",
    layout: "left",
    backgroundImage: "/images/home/last-cover1.png",
  },

  coverage: {
    icon: "Phone",
    title: "Still have questions?",
    description: "Our support team is ready to help you anytime.",
    buttonText: "Call Now: 09614 620 252",
    buttonHref: "tel:09614620252",
    variant: "red",
    layout: "left",
    backgroundImage: "/images/home/last-cover1.png",
  },

  about: {
    icon: "Antenna",
    title: "Let's Build a Better Future Together",
    description: "Fast, reliable, and always by your side.",
    buttonText: "Get in Touch",
    buttonHref: "/contact",
    variant: "red",
    layout: "center",
    backgroundImage: "/images/home/last-cover1.png",
  },

  contact: {
    icon: "Headphones",
    title: "We're Here to Help You Connect",
    description:
      "Have a question, need support, or want to work with us? Our team is always ready to assist you.",
    buttonText: "Get Connected Now",
    buttonHref: "/contact",
    variant: "red",
    layout: "center",
    backgroundImage: "/images/home/last-cover1.png",
  },
};
