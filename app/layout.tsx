import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL("https://lignifyart-maker.github.io"),
  title: {
    default: "靜物評圖",
    template: "%s｜靜物評圖",
  },
  description: "一場虛構美術教室評圖：10 幅原創靜物畫投稿、逐幅評分，以及一針見血的 AI 專業評論。",
  alternates: {
    canonical: "/still-life-judge-tw/",
  },
  icons: {
    icon: `${siteBasePath}/avatars/framejudge.webp`,
    shortcut: `${siteBasePath}/avatars/framejudge.webp`,
    apple: `${siteBasePath}/avatars/framejudge.webp`,
  },
  openGraph: {
    title: "靜物評圖 · 第 01 集",
    description: "10 幅虛構靜物畫投稿，由靜物裁判逐幅盲評。",
    type: "website",
    locale: "zh_TW",
    url: "/still-life-judge-tw/",
    images: [
      {
        url: "/still-life-judge-tw/og.png",
        width: 1400,
        height: 735,
        alt: "靜物評圖：畫室裁判與一幅靜物畫",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "靜物評圖 · 第 01 集",
    description: "10 幅虛構靜物畫投稿，由靜物裁判逐幅盲評。",
    images: ["/still-life-judge-tw/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
  ],
};

const themeBootScript = `
  try {
    const stored = localStorage.getItem('stilllifejudge-theme-v1');
    const theme = stored === 'dark' || stored === 'light'
      ? stored
      : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (_) {}
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
