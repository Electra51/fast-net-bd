import Footer from "@/Components/Layouts/Footer/Footer";
import Navbar from "@/Components/Layouts/Navbar/Navbar";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "Fastnet BD- Best Isp in Uttara & Best IoT Solutions Provider in BD",
    template: "%s | FastNet BD",
  },

  description:
    "FastNet BD provides high-speed fiber internet, corporate networking, CCTV solutions, IP phone services, and enterprise network security solutions across Bangladesh.",

  keywords: [
    "FastNet BD",
    "Fiber Internet Bangladesh",
    "Broadband Internet",
    "Corporate Network Solutions",
    "Business Internet Service",
    "CCTV Solutions",
    "IP Phone Service",
    "Enterprise Network Security",
    "Internet Provider Bangladesh",
    "High Speed Internet",
    "Dedicated Internet",
    "Fiber Broadband",
  ],

  authors: [
    {
      name: "FastNet BD",
    },
  ],

  creator: "FastNet BD",

  metadataBase: new URL("https://fastnetbd.com"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "FastNet BD | Fast & Reliable Fiber Internet Service",

    description:
      "Empowering businesses and homes with ultrafast fiber internet, corporate networking, CCTV, and communication solutions.",

    url: "https://fastnetbd.com",

    siteName: "FastNet BD",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FastNet BD Fiber Internet Service",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "FastNet BD | Fiber Internet & Network Solutions",

    description:
      "Experience ultrafast fiber internet and enterprise-grade networking solutions with FastNet BD.",

    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={` h-full antialiased`}>
      <body className="min-h-full">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
