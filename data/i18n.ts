import type { Locale } from "./types";

export const locales: { code: Locale; label: string; shortLabel: string; htmlLang: string }[] = [
  { code: "zh", label: "简体中文", shortLabel: "简体", htmlLang: "zh-CN" },
  { code: "en", label: "English", shortLabel: "EN", htmlLang: "en" },
  { code: "zhHant", label: "繁體中文", shortLabel: "繁體", htmlLang: "zh-Hant" }
];

export const defaultLocale: Locale = "zh";

export const i18n = {
  nav: {
    home: { zh: "首页", en: "Home", zhHant: "首頁" },
    about: { zh: "简介", en: "About", zhHant: "簡介" },
    focus: { zh: "方向", en: "Focus", zhHant: "方向" },
    projects: { zh: "项目", en: "Projects", zhHant: "項目" },
    publications: { zh: "论文", en: "Publications", zhHant: "論文" },
    experience: { zh: "经历", en: "Experience", zhHant: "經歷" },
    education: { zh: "教育", en: "Education", zhHant: "教育" },
    stack: { zh: "技术栈", en: "Stack", zhHant: "技術棧" },
    contact: { zh: "联系", en: "Contact", zhHant: "聯絡" }
  },
  actions: {
    downloadCv: { zh: "下载简历", en: "Download CV", zhHant: "下載履歷" },
    viewProjects: { zh: "查看项目", en: "View Projects", zhHant: "查看項目" },
    contactMe: { zh: "联系我", en: "Contact", zhHant: "聯絡我" },
    expand: { zh: "查看详情", en: "View details", zhHant: "查看詳情" },
    collapse: { zh: "收起详情", en: "Collapse details", zhHant: "收起詳情" },
    openGithub: { zh: "打开 GitHub", en: "Open GitHub", zhHant: "開啟 GitHub" },
    toggleTheme: { zh: "切换主题", en: "Toggle theme", zhHant: "切換主題" },
    openMenu: { zh: "打开菜单", en: "Open menu", zhHant: "開啟選單" },
    closeMenu: { zh: "关闭菜单", en: "Close menu", zhHant: "關閉選單" }
  },
  sections: {
    about: {
      eyebrow: { zh: "Profile", en: "Profile", zhHant: "Profile" },
      title: { zh: "关于我", en: "About me", zhHant: "關於我" }
    },
    focus: {
      eyebrow: { zh: "Research Focus", en: "Research Focus", zhHant: "Research Focus" },
      title: { zh: "研究方向", en: "Research interests", zhHant: "研究方向" }
    },
    projects: {
      eyebrow: { zh: "Selected Projects", en: "Selected Projects", zhHant: "Selected Projects" },
      title: { zh: "精选项目", en: "Selected projects", zhHant: "精選項目" },
      filterAll: { zh: "全部", en: "All", zhHant: "全部" }
    },
    publications: {
      eyebrow: { zh: "Publications", en: "Publications", zhHant: "Publications" },
      title: { zh: "学术论文", en: "Selected papers", zhHant: "學術論文" }
    },
    experience: {
      eyebrow: { zh: "Experience", en: "Experience", zhHant: "Experience" },
      title: { zh: "教学与实习", en: "Teaching and internships", zhHant: "教學與實習" }
    },
    education: {
      eyebrow: { zh: "Education", en: "Education", zhHant: "Education" },
      title: { zh: "教育背景", en: "Education", zhHant: "教育背景" }
    },
    stack: {
      eyebrow: { zh: "Tech Stack", en: "Tech Stack", zhHant: "Tech Stack" },
      title: { zh: "技术与工具", en: "Tools and methods", zhHant: "技術與工具" }
    },
    contact: {
      eyebrow: { zh: "Contact", en: "Contact", zhHant: "Contact" },
      title: { zh: "联系与合作", en: "Get in touch", zhHant: "聯絡與合作" }
    }
  },
  labels: {
    status: { zh: "状态", en: "Status", zhHant: "狀態" },
    stack: { zh: "技术栈", en: "Stack", zhHant: "技術棧" },
    highlights: { zh: "展示重点", en: "Highlights", zhHant: "展示重點" },
    metrics: { zh: "指标", en: "Metrics", zhHant: "指標" },
    keywords: { zh: "关键词", en: "Keywords", zhHant: "關鍵詞" },
    awards: { zh: "奖项", en: "Awards", zhHant: "獎項" }
  }
};

export const navItems = [
  ["home", "home"],
  ["focus", "focus"],
  ["projects", "projects"],
  ["publications", "publications"],
  ["experience", "experience"],
  ["education", "education"],
  ["about", "about"],
  ["stack", "stack"],
  ["contact", "contact"]
] as const;
