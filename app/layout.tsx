import type { Metadata } from "next";
import { Noto_Sans_SC, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "免费 Waline 评论后端托管 — ZeroCat",
  description:
    "免费托管完整的 Waline 评论后端，无需自建服务器，无需数据库配置。支持评论审核、反垃圾检测、多渠道通知，完全兼容 Waline 官方客户端。",
  keywords: [
    "Waline",
    "评论系统",
    "评论托管",
    "免费评论后端",
    "Waline托管",
    "博客评论",
    "静态网站评论",
    "serverURL",
    "评论区",
    "评论服务",
  ],
  openGraph: {
    type: "website",
    title: "免费 Waline 评论后端托管 — ZeroCat",
    description:
      "免费托管完整的 Waline 评论后端，无需自建服务器，无需数据库配置。支持评论审核、反垃圾检测、多渠道通知，完全兼容 Waline 官方客户端。",
    locale: "zh_CN",
    siteName: "ZeroCat Waline 托管",
  },
  twitter: {
    card: "summary_large_image",
    title: "免费 Waline 评论后端托管 — ZeroCat",
    description:
      "免费托管完整的 Waline 评论后端，无需自建服务器，无需数据库配置。支持评论审核、反垃圾检测、多渠道通知，完全兼容 Waline 官方客户端。",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "ZeroCat Waline 托管",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Web",
              description:
                "免费的 Waline 评论后端托管服务，无需自建服务器，无需数据库配置，开箱即用。",
              url: "https://zerocat.dev/app/commentservice",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "CNY",
                description: "免费使用",
              },
              featureList: [
                "托管后端实例",
                "评论审核面板",
                "反垃圾检测",
                "多渠道通知",
                "用户权限管理",
                "多空间隔离",
              ],
              provider: {
                "@type": "Organization",
                name: "ZeroCat",
                url: "https://zerocat.dev",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: "如何使用 ZeroCat Waline 托管服务",
              description: "三步完成 Waline 评论系统接入",
              step: [
                {
                  "@type": "HowToStep",
                  position: 1,
                  name: "创建评论空间",
                  text: "填写空间名称，平台自动为你分配一个 Waline 后端实例和 serverURL。",
                },
                {
                  "@type": "HowToStep",
                  position: 2,
                  name: "配置你的偏好",
                  text: "在管理面板中设置审核模式、通知渠道、反垃圾规则等，按需开启。",
                },
                {
                  "@type": "HowToStep",
                  position: 3,
                  name: "嵌入你的网站",
                  text: "将 serverURL 填入 @waline/client 的配置中，评论区立即生效。",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Waline 托管服务是否免费？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "是的，ZeroCat 提供完全免费的 Waline 后端托管服务，包含评论审核、反垃圾检测、多渠道通知等完整功能。",
                  },
                },
                {
                  "@type": "Question",
                  name: "是否支持迁移到自建服务器？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "完全支持。你的数据属于你自己，可以随时导出评论数据并导入到自建的 Waline 实例中，无缝切换，不丢失任何评论。没有供应商锁定。",
                  },
                },
                {
                  "@type": "Question",
                  name: "托管服务与 Waline 官方客户端兼容吗？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "完全兼容。托管后端提供标准的 Waline Server API，支持 @waline/client、Vue、React、Hexo、VuePress、Hugo 等所有兼容 Waline 协议的客户端。",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${notoSansSC.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
