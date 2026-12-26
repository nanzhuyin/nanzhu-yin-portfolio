import type { Metadata } from "next";
import "./globals.css";
import { SiteProvider } from "@/components/site-provider";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const localizedHome = publicBasePath ? `${publicBasePath}/` : "/";

export const metadata: Metadata = {
  title: "阴南竹 · Nanzhu Yin | Research & Teaching",
  description: "阴南竹的研究与教学主页。岭南大学人工智能研究博士生，港专学院兼职讲师。研究智能合约安全、多智能体协作与知识检索。",
  keywords: ["YIN Nanzhu", "AI Security", "Smart Contract Auditing", "LLM Agent", "RAG Systems", "Web3 Research"],
  openGraph: {
    title: "阴南竹 · Nanzhu Yin | Research & Teaching",
    description: "Research on smart contract security, LLM agents and knowledge retrieval, with teaching in computer science.",
    type: "profile"
  },
  robots: { index: true, follow: true },
  alternates: {
    languages: {
      "zh-CN": localizedHome,
      en: localizedHome,
      "zh-Hant": localizedHome
    }
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.classList.toggle('light',localStorage.getItem('portfolio-theme')==='light')}catch{}` }} />
      </head>
      <body className="antialiased">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
