import type { EntityBadge, LocalizedList, LocalizedText } from "./types";
import { lingnanBadge } from "./education";

export type Experience = {
  id: string;
  badge: EntityBadge;
  company: LocalizedText;
  period?: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  stack?: string[];
  highlights?: LocalizedList;
};

export const teaching: Experience[] = [
  {
    id: "hkct",
    badge: { label: "HKCT", tone: "lime" },
    company: {
      zh: "港专学院",
      en: "HKCT Institute of Higher Education",
      zhHant: "港專學院"
    },
    period: { zh: "2026.09 – 至今", en: "Sep 2026 – Present", zhHant: "2026.09 – 至今" },
    role: { zh: "兼职讲师", en: "Part-time Lecturer", zhHant: "兼職講師" },
    summary: {
      zh: "在网络空间科技学院任教，负责课堂教学和教学材料编写。",
      en: "I teach at the Institute of Cyberspace Technology and develop teaching materials.",
      zhHant: "在網絡空間科技學院任教，負責課堂教學及教材編寫。"
    }
  },
  {
    id: "lingnan-ta",
    badge: lingnanBadge,
    company: { zh: "岭南大学", en: "Lingnan University", zhHant: "嶺南大學" },
    role: { zh: "兼职助教", en: "Part-time Teaching Assistant", zhHant: "兼職助教" },
    summary: {
      zh: "在实践课上分步演示软件安装和环境配置，跟进学生进度，协助排查依赖和操作问题。",
      en: "I guided students through software setup in practical classes, tracked their progress and helped them resolve dependency and configuration issues.",
      zhHant: "在實習課上逐步示範軟件安裝和環境設定，跟進學生進度，協助排查相依套件和操作問題。"
    }
  }
];

export const experience: Experience[] = [
  {
    id: "kaidi-feiyan",
    badge: { label: "Chengdu Kaidifeiyan Technology", icon: "building", tone: "lime" },
    company: {
      zh: "成都凯迪飞研科技有限责任公司",
      en: "Chengdu Kaidifeiyan Technology Co., Ltd.",
      zhHant: "成都凱迪飛研科技有限責任公司"
    },
    period: { zh: "2026.06 – 2026.08", en: "Jun – Aug 2026", zhHant: "2026.06 – 2026.08" },
    role: {
      zh: "开发工程师助理",
      en: "Assistant Development Engineer",
      zhHant: "開發工程師助理"
    },
    summary: {
      zh: "参与内网 AI 公文排版系统与 LightRAG 知识库的部署联调，测试文档解析、图谱构建与检索流程。",
      en: "I helped deploy an internal AI document formatting system and a LightRAG knowledge base, testing document parsing, graph construction and retrieval.",
      zhHant: "參與內網 AI 公文排版系統與 LightRAG 知識庫的部署及整合測試，驗證文件解析、圖譜構建及檢索流程。"
    },
    stack: [
      "Ubuntu",
      "Docker",
      "GPUStack",
      "HiClaw/CoPaw",
      "Matrix/Element",
      "Higress",
      "MinIO",
      "LightRAG",
      "MinerU",
      "LlamaIndex",
      "PostgreSQL",
      "Neo4j",
      "Milvus",
      "Ollama",
      "Qwen",
      "FastAPI",
      "RESTful API"
    ],
    highlights: {
      zh: [
        "参与部署内网 AI 公文排版系统。GPUStack 提供模型服务，HiClaw/CoPaw、Matrix/Element 与部门 Worker 配合，自动识别并排版上传的 Word 文档，返回 DOCX 文件。",
        "为仿真、技术、综管、机载、市场、采购、党群、质量、产品、财务 10 个部门规划独立的会话空间、Worker 和文件目录。",
        "部署并记录 LightRAG Server + WebUI 知识库链路，接入 qwen3.6:27b 与 qwen3-embedding:4b，完成文档上传、知识图谱生成、/query API 查询、references 返回与 naive/local 检索测试。",
        "参与设计面向领域知识的指令增强方案，从文档中构建知识图谱，生成 Wiki 和术语映射表，再结合实时检索与用户反馈改进指令。",
        "整理 LightRAG 模块机制，覆盖 parser、chunker、embedding、实体关系抽取、图谱存储、query 模式、references、LLM cache 与 rerank 的作用边界。",
        "细化文档接入、解析与分块方案，梳理 MinerUReader、SimpleDirectoryReader、OCR、版面解析、Markdown 结构化输出、EntityFragmentizer 实体分片及 Qwen3-Embedding-4B 向量化流程。",
        "规划 PostgreSQL + Neo4j + Milvus 数据架构与检索链路，区分文档元数据、实体关系图谱、向量索引、Wiki 页面、术语映射表、查询日志和审核记录等核心数据对象。",
        "梳理 RESTful API 与模块设计，覆盖文档上传、解析任务查询、图谱构建、Wiki 生成、术语映射发布、指令规范化、知识检索、日志审计等接口与功能模块。",
        "参与地面完整版本与机载轻量版本部署思路整理，围绕 Qwen3.6-27B、Qwen3-Embedding-4B、Qwen3-Reranker-4B 等模型服务形成部署分层。"
      ],
      en: [
        "I helped integrate GPUStack, HiClaw/CoPaw, Matrix/Element and departmental workers into an internal system that reads and formats uploaded Word documents and returns DOCX files.",
        "I planned separate rooms, workers and directories for ten departments covering simulation, technology, administration, avionics, marketing, procurement, party affairs, quality, product and finance.",
        "I deployed LightRAG Server and WebUI with qwen3.6:27b and qwen3-embedding:4b. I tested uploads, graph generation, the /query API, source references, and both naive and local retrieval.",
        "I helped design a way to adapt model instructions to domain terminology. The plan linked document parsing, knowledge graphs, wiki pages and terminology maps with live retrieval and user feedback.",
        "I documented how LightRAG handles parsing, chunking, embeddings, entity and relation extraction, graph storage, queries, source references, model caching and reranking.",
        "I mapped how MinerUReader and SimpleDirectoryReader handle ingestion, followed by OCR, layout analysis, Markdown output, EntityFragmentizer chunking and Qwen3-Embedding-4B embeddings.",
        "I planned storage and retrieval across PostgreSQL, Neo4j and Milvus for document metadata, graphs, vector indexes, wiki pages, terminology maps, query logs and audit records.",
        "I outlined REST APIs for uploads, parsing progress, graph and wiki generation, terminology updates, instruction normalization, knowledge retrieval and log auditing.",
        "I helped plan full ground and lightweight onboard deployments using Qwen3.6-27B, Qwen3-Embedding-4B and Qwen3-Reranker-4B."
      ],
      zhHant: [
        "參與部署內網 AI 公文排版系統。GPUStack 提供模型服務，HiClaw/CoPaw、Matrix/Element 與部門 Worker 配合，自動識別及排版上傳的 Word 文件，傳回 DOCX 檔案。",
        "為仿真、技術、綜管、機載、市場、採購、黨群、質量、產品、財務 10 個部門規劃獨立的對話空間、Worker 和檔案目錄。",
        "部署並記錄 LightRAG Server + WebUI 知識庫鏈路，接入 qwen3.6:27b 與 qwen3-embedding:4b，完成文檔上傳、知識圖譜生成、/query API 查詢、references 返回與 naive/local 檢索測試。",
        "參與設計面向領域知識的指令增強方案，從文件中構建知識圖譜，生成 Wiki 和術語對照表，再結合即時檢索與用戶反饋改進指令。",
        "整理 LightRAG 模組機制，覆蓋 parser、chunker、embedding、實體關係抽取、圖譜存儲、query 模式、references、LLM cache 與 rerank 的作用邊界。",
        "細化文檔接入、解析與分塊方案，梳理 MinerUReader、SimpleDirectoryReader、OCR、版面解析、Markdown 結構化輸出、EntityFragmentizer 實體分片及 Qwen3-Embedding-4B 向量化流程。",
        "規劃 PostgreSQL + Neo4j + Milvus 數據架構與檢索鏈路，區分文檔元資料、實體關係圖譜、向量索引、Wiki 頁面、術語映射表、查詢日誌和審核記錄等核心數據對象。",
        "梳理 RESTful API 與模組設計，覆蓋文檔上傳、解析任務查詢、圖譜構建、Wiki 生成、術語映射發布、指令規範化、知識檢索、日誌審計等接口與功能模組。",
        "參與地面完整版本與機載輕量版本部署思路整理，圍繞 Qwen3.6-27B、Qwen3-Embedding-4B、Qwen3-Reranker-4B 等模型服務形成部署分層。"
      ]
    }
  },
  {
    id: "xiechuang-data",
    badge: { label: "Sharetronic Data Technology", imageSrc: "/affiliations/sharetronic-icon.png", tone: "emerald" },
    company: {
      zh: "协创数据技术股份有限公司",
      en: "Sharetronic Data Technology Co., Ltd.",
      zhHant: "協創數據技術股份有限公司"
    },
    period: { zh: "2025.07 – 2025.08", en: "Jul – Aug 2025", zhHant: "2025.07 – 2025.08" },
    role: {
      zh: "软件工程师助理",
      en: "Assistant Software Engineer",
      zhHant: "軟體工程師助理"
    },
    summary: {
      zh: "搭建 Ubuntu 开发环境，参与企业 SDK 编译与构建验证，排查依赖、路径和版本兼容问题。",
      en: "I set up Ubuntu environments for SDK builds, checked the output and resolved dependency, path and version conflicts.",
      zhHant: "搭建 Ubuntu 開發環境，參與企業 SDK 編譯及構建驗證，排查相依套件、路徑及版本兼容問題。"
    },
    stack: ["Linux", "Ubuntu", "Virtual machines", "SDK builds", "Shell", "Environment variables", "Dependency management"],
    highlights: {
      zh: [
        "参与企业 SDK 编译环境搭建与编译流程实践，从零完成 Ubuntu 虚拟机部署、Linux 开发环境配置、依赖组件安装及基础工具链准备。",
        "基于企业内部 SDK 编译流程，完成源码获取、依赖安装、环境变量配置、编译脚本执行、编译报错排查与构建结果验证。",
        "针对依赖缺失、路径配置、权限设置与版本适配等问题进行定位和处理，提升 Linux 环境下工程调试、技术文档阅读与问题排查能力。"
      ],
      en: [
        "I set up Ubuntu virtual machines and installed the Linux toolchain and dependencies for the SDK.",
        "I retrieved the source code, configured environment variables, ran the build scripts and checked the resulting files.",
        "I used documentation and compiler errors to diagnose missing dependencies, incorrect paths, file permissions and version conflicts."
      ],
      zhHant: [
        "參與企業 SDK 編譯環境搭建與編譯流程實踐，從零完成 Ubuntu 虛擬機部署、Linux 開發環境配置、依賴組件安裝及基礎工具鏈準備。",
        "基於企業內部 SDK 編譯流程，完成源碼獲取、依賴安裝、環境變數配置、編譯腳本執行、編譯報錯排查與構建結果驗證。",
        "針對依賴缺失、路徑配置、權限設置與版本適配等問題進行定位和處理，提升 Linux 環境下工程調試、技術文檔閱讀與問題排查能力。"
      ]
    }
  }
];
