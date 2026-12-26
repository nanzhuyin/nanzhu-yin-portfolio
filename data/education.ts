import type { EntityBadge, LocalizedText } from "./types";

export type Education = {
  badge: EntityBadge;
  school: LocalizedText;
  degree: LocalizedText;
  period: string | LocalizedText;
  distinction?: string;
  details?: LocalizedText;
};

export const lingnanBadge: EntityBadge = {
  label: "Lingnan University",
  imageSrc: "/affiliations/lingnan-crest.svg",
  shape: "square",
  logoMode: "crest",
  tone: "cyan"
};

const cqustBadge: EntityBadge = {
  label: "Chongqing University of Science and Technology",
  imageSrc: "/affiliations/cqust-crest.png",
  shape: "square",
  logoMode: "crest",
  tone: "sky"
};

export const education: Education[] = [
  {
    badge: lingnanBadge,
    school: { zh: "岭南大学", en: "Lingnan University", zhHant: "嶺南大學" },
    degree: {
      zh: "人工智能研究博士（DAIS）在读",
      en: "Doctor of Artificial Intelligence Studies (DAIS)",
      zhHant: "人工智能研究博士（DAIS）在讀"
    },
    period: { zh: "2026 – 至今", en: "2026 – Present", zhHant: "2026 – 至今" },
    details: {
      zh: "研究大模型如何辅助智能合约安全分析，以及如何评估审计工作流。",
      en: "My research examines how language models support smart contract security analysis and how to evaluate audit workflows.",
      zhHant: "研究大型語言模型如何輔助智能合約安全分析，以及如何評估審計工作流程。"
    }
  },
  {
    badge: lingnanBadge,
    school: { zh: "岭南大学", en: "Lingnan University", zhHant: "嶺南大學" },
    degree: {
      zh: "人工智能与商业分析理学硕士",
      en: "MSc in Artificial Intelligence and Business Analytics",
      zhHant: "人工智能與商業分析理學碩士"
    },
    period: "2025 – 2026",
    distinction: "GPA 3.53/4.0 · Distinction",
    details: {
      zh: "主修机器学习、深度学习、区块链与人工智能基础。",
      en: "Coursework included machine learning, deep learning, blockchain and the foundations of AI.",
      zhHant: "主修機器學習、深度學習、區塊鏈與人工智能基礎。"
    }
  },
  {
    badge: lingnanBadge,
    school: { zh: "岭南大学", en: "Lingnan University", zhHant: "嶺南大學" },
    degree: {
      zh: "融合科技理学硕士",
      en: "MSc in Cross-disciplinary Technologies",
      zhHant: "融合科技理學碩士"
    },
    period: "2024 – 2025",
    distinction: "GPA 3.33/4.0",
    details: {
      zh: "主修计算机系统与编程基础、控制系统与人工智能应用、产品与流程设计。",
      en: "I studied computer systems and programming, control systems and AI applications, and product and process design.",
      zhHant: "主修計算機系統與編程基礎、控制系統與人工智能應用、產品與流程設計。"
    }
  },
  {
    badge: cqustBadge,
    school: { zh: "重庆科技大学", en: "Chongqing University of Science and Technology", zhHant: "重慶科技大學" },
    degree: { zh: "能源化学工程学士", en: "BEng in Energy Chemical Engineering", zhHant: "能源化學工程學士" },
    period: "2020 – 2024",
    details: {
      zh: "主修物理化学、有机化学、无机化学与分析化学。",
      en: "I studied physical, organic, inorganic and analytical chemistry.",
      zhHant: "主修物理化學、有機化學、無機化學與分析化學。"
    }
  }
];

export const awards = {
  zh: ["大学英语四级", "重庆科技大学化学实验竞赛团体二等奖"],
  en: ["College English Test Band 4", "Second Prize, Team Award, Chemistry Experiment Competition, Chongqing University of Science and Technology"],
  zhHant: ["大學英語四級", "重慶科技大學化學實驗競賽團體二等獎"]
};
