export type CoverageCategory = "all" | "key" | "sectors";

export interface CoverageLocation {
  id: number;
  name: string;
  category: CoverageCategory[];
}

export interface CoverageStat {
  icon: string;
  value: string;
  title: string;
  description: string;
}

export const coverageCategories = [
  { id: "all" as CoverageCategory, name: "All Areas" },
  { id: "key" as CoverageCategory, name: "Key Areas" },
  { id: "sectors" as CoverageCategory, name: "All Sectors" },
];

export const coverageLocations: CoverageLocation[] = [
  // Key Areas
  { id: 1, name: "Uttara All Sectors", category: ["all", "key"] },
  { id: 2, name: "Ranabola", category: ["all", "key"] },
  { id: 3, name: "Dour", category: ["all", "key"] },
  { id: 4, name: "Kamalpara", category: ["all", "key"] },
  { id: 5, name: "Nolvog", category: ["all", "key"] },
  { id: 6, name: "Dholipara", category: ["all", "key"] },
  { id: 7, name: "Diabari", category: ["all", "key"] },
  // Sectors
  { id: 8, name: "Sector-01", category: ["all", "sectors"] },
  { id: 9, name: "Sector-02", category: ["all", "sectors"] },
  { id: 10, name: "Sector-03", category: ["all", "sectors"] },
  { id: 11, name: "Sector-03", category: ["all", "sectors"] },
  { id: 12, name: "Sector-04", category: ["all", "sectors"] },
  { id: 13, name: "Sector-05", category: ["all", "sectors"] },
  { id: 14, name: "Sector-06", category: ["all", "sectors"] },
  { id: 15, name: "Sector-07", category: ["all", "sectors"] },
  { id: 16, name: "Sector-08", category: ["all", "sectors"] },
  { id: 17, name: "Sector-10", category: ["all", "sectors"] },
  { id: 18, name: "Sector-11", category: ["all", "sectors"] },
  { id: 19, name: "Sector-12", category: ["all", "sectors"] },
  { id: 20, name: "Sector-13", category: ["all", "sectors"] },
  { id: 21, name: "Sector-14", category: ["all", "sectors"] },
  { id: 22, name: "Sector-15", category: ["all", "sectors"] },
  { id: 23, name: "Sector-16", category: ["all", "sectors"] },
  { id: 24, name: "Sector-17", category: ["all", "sectors"] },
  { id: 25, name: "Sector-18", category: ["all", "sectors"] },
  { id: 26, name: "Sector-19", category: ["all", "sectors"] },
  { id: 27, name: "Sector-20", category: ["all", "sectors"] },
  { id: 28, name: "Sector-21", category: ["all", "sectors"] },
  { id: 29, name: "Sector-22", category: ["all", "sectors"] },
  { id: 30, name: "Sector-23", category: ["all", "sectors"] },
  { id: 31, name: "Sector-24", category: ["all", "sectors"] },
];

export const coverageStats: CoverageStat[] = [
  {
    icon: "Building",
    value: "100%",
    title: "Uttara Coverage",
    description: "All sectors covered",
  },
  {
    icon: "Users",
    value: "50K+",
    title: "Happy Customers",
    description: "Trusted by thousands",
  },
  {
    icon: "Antenna",
    value: "99.9%",
    title: "Network Uptime",
    description: "Reliable & consistent",
  },
  {
    icon: "Gauge",
    value: "Blazing Fast",
    title: "Speed",
    description: "Built for performance",
  },
  {
    icon: "Headphones",
    value: "24/7",
    title: "Local Support",
    description: "Always here for you",
  },
];
