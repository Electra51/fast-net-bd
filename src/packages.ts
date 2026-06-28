export type PackageTheme = "blue" | "green" | "purple" | "orange" | "red";

export interface Package {
  id: number;
  name: string;
  badge: string;
  theme: PackageTheme;
  speed: number;
  monthlyPrice: number;
  halfYearlyPrice: number;
  features: string[];
  popular?: boolean;
}

export const themeColors: Record<
  PackageTheme,
  {
    bg: string;
    bgLight: string;
    bgGradient: string;
    text: string;
    border: string;
    button: string;
    buttonHover: string;
    check: string;
    ribbon: string;
  }
> = {
  blue: {
    bg: "bg-blue-50",
    bgLight: "bg-blue-50/50",
    bgGradient: "from-blue-500/10 to-transparent",
    text: "text-blue-600",
    border: "border-blue-500",
    button: "bg-blue-500",
    buttonHover: "hover:bg-blue-600",
    check: "text-blue-500",
    ribbon: "bg-blue-500",
  },
  green: {
    bg: "bg-green-50",
    bgLight: "bg-green-50/50",
    bgGradient: "from-green-500/10 to-transparent",
    text: "text-green-600",
    border: "border-green-500",
    button: "bg-green-500",
    buttonHover: "hover:bg-green-600",
    check: "text-green-500",
    ribbon: "bg-green-500",
  },
  purple: {
    bg: "bg-purple-50",
    bgLight: "bg-purple-50/50",
    bgGradient: "from-purple-500/10 to-transparent",
    text: "text-purple-600",
    border: "border-purple-500",
    button: "bg-purple-500",
    buttonHover: "hover:bg-purple-600",
    check: "text-purple-500",
    ribbon: "bg-purple-500",
  },
  orange: {
    bg: "bg-orange-50",
    bgLight: "bg-orange-50/50",
    bgGradient: "from-orange-500/10 to-transparent",
    text: "text-orange-600",
    border: "border-orange-500",
    button: "bg-orange-500",
    buttonHover: "hover:bg-orange-600",
    check: "text-orange-500",
    ribbon: "bg-orange-500",
  },
  red: {
    bg: "bg-red-50",
    bgLight: "bg-red-50/50",
    bgGradient: "from-red-500/10 to-transparent",
    text: "text-red-600",
    border: "border-red-500",
    button: "bg-red-500",
    buttonHover: "hover:bg-red-600",
    check: "text-red-500",
    ribbon: "bg-red-500",
  },
};

export const packages: Package[] = [
  {
    id: 1,
    name: "Package - 1",
    badge: "BASIC",
    theme: "blue",
    speed: 40,
    monthlyPrice: 850,
    halfYearlyPrice: 4590,
    features: [
      "40 Mbps",
      "PPPoE",
      "Fastest Reachability",
      "Extra Speed on VAS",
      "Bufferless Cached Content",
      "FTTH Network",
      "99% Internet Uptime",
    ],
  },
  {
    id: 2,
    name: "Package - 2",
    badge: "POPULAR",
    theme: "green",
    speed: 60,
    monthlyPrice: 1050,
    halfYearlyPrice: 5670,
    popular: true,
    features: [
      "60 Mbps",
      "PPPoE",
      "Fastest Reachability",
      "Extra Speed on VAS",
      "Bufferless Cached Content",
      "FTTH Network",
      "99% Internet Uptime",
    ],
  },
  {
    id: 3,
    name: "Package - 3",
    badge: "ADVANCED",
    theme: "purple",
    speed: 70,
    monthlyPrice: 1250,
    halfYearlyPrice: 6750,
    features: [
      "70 Mbps",
      "Private IP",
      "Fastest Reachability",
      "Extra Speed on VAS",
      "Bufferless Cached Content",
      "FTTH Network",
      "99% Internet Uptime",
    ],
  },
  {
    id: 4,
    name: "Package - 4",
    badge: "PREMIUM",
    theme: "orange",
    speed: 80,
    monthlyPrice: 1550,
    halfYearlyPrice: 8370,
    features: [
      "80 Mbps",
      "Public IP",
      "Fastest Reachability",
      "Extra Speed on VAS",
      "Bufferless Cached Content",
      "FTTH Network",
      "99% Internet Uptime",
    ],
  },
  {
    id: 5,
    name: "Package - 5",
    badge: "ULTIMATE",
    theme: "red",
    speed: 100,
    monthlyPrice: 2050,
    halfYearlyPrice: 11070,
    features: [
      "100 Mbps",
      "Public IP",
      "Fastest Reachability",
      "Extra Speed on VAS",
      "Bufferless Cached Content",
      "FTTH Network",
      "99% Internet Uptime",
    ],
  },
];
