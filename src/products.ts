export type ProductCategory =
  | "all"
  | "cctv"
  | "smart-switch"
  | "smart-door-lock"
  | "ip-phone"
  | "networking";

export interface Product {
  id: number;
  title: string;
  category: ProductCategory;
  image: string;
  features: string[];
  slug: string;
}

export interface Category {
  id: ProductCategory | "all";
  name: string;
  icon: string; // lucide icon name as string
}

export const categories: Category[] = [
  { id: "all", name: "All Products", icon: "LayoutGrid" },
  { id: "cctv", name: "CCTV Solutions", icon: "Camera" },
  { id: "smart-switch", name: "Smart Switch", icon: "ToggleRight" },
  { id: "smart-door-lock", name: "Smart Door Lock", icon: "Lock" },
  { id: "ip-phone", name: "IP Phone", icon: "Phone" },
  { id: "networking", name: "Networking Devices", icon: "Network" },
];

export const products: Product[] = [
  {
    id: 1,
    title: "Smart Switch",
    category: "smart-switch",
    image: "/images/product/cctv.png",
    slug: "smart-switch",
    features: [
      "WiFi Connectivity",
      "Touch Control",
      "Voice Control (Alexa/Google)",
      "Schedule & Timer",
    ],
  },
  {
    id: 2,
    title: "Smart Door Lock",
    category: "smart-door-lock",
    image: "/images/product/doorlock.png",
    slug: "smart-door-lock",
    features: [
      "Fingerprint Access",
      "Password Unlock",
      "RFID Card Access",
      "Mobile App Control",
    ],
  },
  {
    id: 3,
    title: "IP Phone",
    category: "ip-phone",
    image: "/images/product/IPphone.png",
    slug: "ip-phone",
    features: [
      "HD Voice Quality",
      "Conference Calling",
      "PoE Support",
      "Call Recording",
    ],
  },
  {
    id: 4,
    title: "CCTV Camera",
    category: "cctv",
    image: "/images/product/cctv.png",
    slug: "cctv-camera",
    features: [
      "2MP / 5MP Resolution",
      "Night Vision",
      "Motion Detection",
      "Mobile Monitoring",
    ],
  },
  {
    id: 5,
    title: "Network Switch",
    category: "networking",
    image: "/images/product/network-switch.png",
    slug: "network-switch",
    features: [
      "High-Speed Connectivity",
      "Plug & Play",
      "Stable Performance",
      "Energy Efficient",
    ],
  },
  {
    id: 6,
    title: "WiFi Router",
    category: "networking",
    image: "/images/product/smart-switch.jpeg",
    slug: "wifi-router",
    features: [
      "High-Speed Internet",
      "Wide Coverage",
      "Dual Band Support",
      "Secure Network",
    ],
  },
];
