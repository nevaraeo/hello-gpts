import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hellogptai.com"),
  title: {
    default: "HELLO GPT官网 - HELLO GPT下载 - 智能 AI 服务平台",
    template: "%s ｜ HELLO GPT",
  },
  description:
    "HELLO GPT官网下载入口。面向个人与企业的智能 AI 服务平台，无需技术背景，几分钟上手 AI 写作、营销文案、办公自动化、智能客服与企业解决方案，效率更高、成本更低。",
  applicationName: "HELLO GPT",
  category: "technology",
  keywords: [
    "HELLO GPT", "Hello GPT", "HelloGPT", "hellogptai",
    "HELLO GPT 官网", "HELLO GPT 下载", "GPT 中文", "ChatGPT 中文",
    "AI 工具", "AI 写作", "AI 营销文案", "AI 办公助手", "AI 客服",
    "AI 翻译润色", "AI 自动化", "企业 AI 解决方案", "AI 提效",
  ],
  authors: [{ name: "HELLO GPT" }],
  creator: "HELLO GPT",
  publisher: "HELLO GPT",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://hellogptai.com",
    siteName: "HELLO GPT",
    title: "HELLO GPT — 让每个人都能轻松用上 AI",
    description:
      "无需技术背景，几分钟上手 AI 写作、营销、办公自动化与企业 AI 解决方案。个人与企业都适用。",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hellogptai",
    title: "HELLO GPT — 让每个人都能轻松用上 AI",
    description:
      "无需技术背景，几分钟上手 AI 写作、营销、办公自动化与企业 AI 解决方案。",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "jR-yUoKUfugX_8XDQGcae9Ag10cEDjd5fQ4MrdSGN1Y",
  },
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://hellogptai.com/#organization",
      name: "HELLO GPT",
      alternateName: ["Hello GPT", "HelloGPT", "HELLO GPT 官网"],
      url: "https://hellogptai.com",
      logo: "https://hellogptai.com/logo.svg",
      description:
        "HELLO GPT 是面向个人与企业的智能 AI 服务平台，让每个人都能轻松用上 AI。",
    },
    {
      "@type": "WebSite",
      "@id": "https://hellogptai.com/#website",
      url: "https://hellogptai.com",
      name: "HELLO GPT",
      alternateName: ["Hello GPT", "HelloGPT"],
      inLanguage: "zh-CN",
      publisher: { "@id": "https://hellogptai.com/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target:
          "https://hellogptai.com/blog?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "HELLO GPT",
      operatingSystem: "Windows, macOS, Linux",
      applicationCategory: "BusinessApplication",
      url: "https://hellogptai.com/download",
      publisher: { "@id": "https://hellogptai.com/#organization" },
      offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="app-bg" aria-hidden />
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
