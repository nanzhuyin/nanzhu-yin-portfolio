import type { LocalizedList, LocalizedText } from "./types";

export const skills: {title: LocalizedText; tools: string[]; methods: LocalizedList}[] = [
  {
    title: { zh: "智能体", en: "AI agents", zhHant: "智能體" },
    tools: ["OpenClaw", "LightRAG", "HiClaw", "CoPaw", "n8n", "Codex", "Copilot"],
    methods: {
      zh: ["多智能体协作", "提示设计", "结构化输出", "风险解释"],
      en: ["Multi-agent workflows", "Prompt design", "Structured output", "Risk explanation"],
      zhHant: ["多智能體協作", "提示設計", "結構化輸出", "風險解釋"]
    }
  },
  {
    title: { zh: "智能合约安全", en: "Contract security", zhHant: "智能合約安全" },
    tools: ["Solidity", "GPTScan", "Slither", "Mythril", "SmartBugs"],
    methods: {
      zh: ["漏洞去重", "误报过滤", "二次验证", "审计报告生成"],
      en: ["Deduplication", "False positive filtering", "Second-pass validation", "Audit reporting"],
      zhHant: ["漏洞去重", "誤報過濾", "二次驗證", "審計報告生成"]
    }
  },
  {
    title: { zh: "检索与知识图谱", en: "Retrieval and graphs", zhHant: "檢索與知識圖譜" },
    tools: ["LightRAG", "MinerU", "LlamaIndex", "PostgreSQL", "Neo4j", "Milvus"],
    methods: {
      zh: ["实体关系抽取", "向量检索", "引用追溯", "知识库生成", "术语映射"],
      en: ["Entity and relation extraction", "Vector search", "Source tracing", "Wiki generation", "Term mapping"],
      zhHant: ["實體關係抽取", "向量檢索", "引用追溯", "知識庫生成", "術語映射"]
    }
  },
  {
    title: { zh: "区块链", en: "Blockchain", zhHant: "區塊鏈" },
    tools: ["Ethereum", "ERC-20", "ERC-721", "Remix", "MetaMask", "NFT", "IPFS"],
    methods: {
      zh: ["链上溯源", "数据确权与访问控制"],
      en: ["On-chain traceability", "Data ownership and access control"],
      zhHant: ["鏈上溯源", "數據確權與存取控制"]
    }
  },
  {
    title: { zh: "自然语言处理", en: "Language processing", zhHant: "自然語言處理" },
    tools: ["BERT", "BERTopic", "TF-IDF"],
    methods: {
      zh: ["逻辑回归", "随机森林", "情感分类", "主题建模", "证据抽取", "人工验证"],
      en: ["Logistic regression", "Random forests", "Sentiment classification", "Topic modeling", "Evidence extraction", "Manual validation"],
      zhHant: ["邏輯回歸", "隨機森林", "情感分類", "主題建模", "證據抽取", "人工驗證"]
    }
  },
  {
    title: { zh: "工程工具", en: "Engineering", zhHant: "工程工具" },
    tools: ["Python", "Linux", "Ubuntu", "Docker", "Shell", "GPUStack", "Ollama", "FastAPI", "REST", "Node.js", "solc-select", "GitHub"],
    methods: {
      zh: ["虚拟机部署", "SDK 编译"],
      en: ["Virtual machines", "SDK builds"],
      zhHant: ["虛擬機部署", "SDK 編譯"]
    }
  },
  {
    title: { zh: "研究与教学", en: "Research and teaching", zhHant: "研究與教學" },
    tools: [],
    methods: {
      zh: ["文献综述", "实验设计", "基准分析", "结果复核", "技术写作", "课堂演示", "实践指导"],
      en: ["Literature review", "Experimental design", "Benchmark analysis", "Result verification", "Technical writing", "Demonstrations", "Lab support"],
      zhHant: ["文獻綜述", "實驗設計", "基準分析", "結果覆核", "技術寫作", "課堂示範", "實踐指導"]
    }
  }
];
