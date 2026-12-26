import type { LocalizedText } from "./types";

export const researchFocus: { title: LocalizedText; description: LocalizedText; tags: string[] }[] = [
  {
    title: { zh: "智能合约安全", en: "Smart contract security", zhHant: "智能合約安全" },
    description: {
      zh: "把不同工具对同一份合约的发现放在一起，合并重复项、复核证据，再把判断依据写进审计报告。",
      en: "I compare findings from different analysis tools, merge duplicates and check the evidence behind each conclusion in the audit report.",
      zhHant: "把不同工具對同一份合約的發現放在一起，合併重複項、覆核證據，再把判斷依據寫進審計報告。"
    },
    tags: ["Solidity", "Slither", "Mythril", "GPTScan"]
  },
  {
    title: { zh: "多智能体协作", en: "Agent collaboration", zhHant: "多智能體協作" },
    description: {
      zh: "让不同智能体分别整理上下文、核验安全问题、撰写报告。保留每一步的输入和输出，方便审计人员复查。",
      en: "Different agents assemble context, check findings and draft reports. Recording each step lets an auditor retrace how the report came together.",
      zhHant: "讓不同智能體分別整理上下文、核驗安全問題、撰寫報告。保留每一步的輸入和輸出，方便審計人員覆查。"
    },
    tags: ["LLM Agents", "OpenClaw", "n8n"]
  },
  {
    title: { zh: "知识图谱与检索", en: "Graphs and retrieval", zhHant: "知識圖譜與檢索" },
    description: {
      zh: "从文档中提取实体和关系，结合图谱与向量检索，让读者可以从回答定位到对应的原文。",
      en: "I extract entities and relationships from documents and combine graph and vector retrieval to connect answers with their sources.",
      zhHant: "從文件中提取實體和關係，結合圖譜與向量檢索，讓讀者可以從回答定位到對應的原文。"
    },
    tags: ["LightRAG", "MinerU", "Neo4j", "Milvus"]
  },
  {
    title: { zh: "区块链与数据溯源", en: "Data provenance", zhHant: "區塊鏈與數據溯源" },
    description: {
      zh: "以低空飞行数据为例，将加密存储的数据与链上记录关联起来，追踪数据的来源和使用权限。",
      en: "Using flight data as a case study, I link encrypted records to blockchain entries to trace their origins and access rights.",
      zhHant: "以低空飛行數據為例，將加密儲存的數據與鏈上記錄關聯起來，追蹤數據的來源和使用權限。"
    },
    tags: ["IPFS", "NFT", "AES-256-GCM", "Foundry"]
  }
];
