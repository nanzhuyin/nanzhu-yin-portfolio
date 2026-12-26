import type { Locale, LocalizedList, LocalizedText } from "./types";
import { withBasePath } from "@/lib/paths";

export const profile = {
  name: { zh: "阴南竹", en: "Nanzhu Yin", zhHant: "陰南竹" },
  email: "kakaxiyidaqi@gmail.com",
  role: {
    zh: "岭南大学博士生 · 港专学院兼职讲师",
    en: "Doctoral student at Lingnan University · Part-time lecturer at HKCT",
    zhHant: "嶺南大學博士生 · 港專學院兼職講師"
  } satisfies LocalizedText,
  heroIntro: {
    zh: "我研究大语言模型如何协助审计智能合约，关注多智能体协作、证据核验与知识检索。",
    en: "I study how language models can help audit smart contracts, with a focus on agent collaboration, evidence verification and knowledge retrieval.",
    zhHant: "我研究大型語言模型如何協助審計智能合約，關注多智能體協作、證據核驗與知識檢索。"
  } satisfies LocalizedText,
  about: {
    zh: [
      "我在岭南大学攻读人工智能研究博士学位（DAIS），此前在这里完成了融合科技和人工智能与商业分析两个硕士项目。",
      "读者能从模型的结论追溯到原始证据吗？无论是搭建内网知识库，还是设计智能合约审计流程，我都会先问这个问题。",
      "在港专学院任教时，我把复杂的操作拆成可以独立验证的步骤。学生可以从运行结果里看出哪一步出了问题，再动手修正。"
    ],
    en: [
      "I am pursuing a Doctor of Artificial Intelligence Studies (DAIS) at Lingnan University, where I earned master’s degrees in Cross-disciplinary Technologies and in Artificial Intelligence and Business Analytics.",
      "Building internal knowledge bases and designing smart contract audits led me to the same question. Can a reader trace a model’s conclusion back to the original evidence?",
      "In my teaching at HKCT Institute of Higher Education, I break complex tasks into steps students can check for themselves. They can use each result to find and fix problems as they go."
    ],
    zhHant: [
      "我在嶺南大學攻讀人工智能研究博士學位（DAIS），此前在這裏完成了融合科技和人工智能與商業分析兩個碩士課程。",
      "讀者能從模型的結論追溯到原始證據嗎？無論是搭建內聯網知識庫，還是設計智能合約審計流程，我都會先問這個問題。",
      "在港專學院任教時，我把複雜的操作拆成可以獨立驗證的步驟。學生可以從執行結果裏看出哪一步出了問題，再動手修正。"
    ]
  } satisfies LocalizedList,
  githubLinks: [
    "https://github.com/YAXUANZ3008/airea2026-ai-teaching-tool-web3-safety",
    "https://github.com/Chaosrussell/Lingnan-CrownCred"
  ]
};

export function cvPath(locale: Locale) {
  return withBasePath(locale === "en" ? "/cv-en.pdf" : "/cv.pdf");
}
