import type { LocalizedText } from "./types";

const published = { zh: "已发表", en: "Published", zhHant: "已發表" };
const accepted = { zh: "已录用", en: "Accepted", zhHant: "已錄用" };

export const papers = {
  wi: {
    venue: "WI-IAT 2026",
    title: "Evidence-Grounded Review Intelligence for Inspectable E-Commerce Knowledge Discovery",
    status: accepted,
    href: "https://www.wi-iat.info/wi-iat2026/pdf/WI_IAT_26_Program.pdf#page=50"
  },
  adma: {
    venue: "ADMA 2026",
    title: "eVTOken: A Privacy-Preserving and Traceable Data Infrastructure for Trustworthy Low-Altitude Economy Application",
    status: published,
    href: "https://doi.org/10.1007/978-981-92-7744-5_27"
  },
  ccsb: {
    venue: "CCSB 2026",
    title: "Evaluating an OpenClaw-Based Workflow for Smart Contract Audit Report Generation",
    status: published,
    href: "https://doi.org/10.1109/CCSB71176.2026.11716475"
  },
  sse: {
    venue: "SSE 2026",
    title: "From Findings to Reports: Multi-Agent Smart Contract Repair-as-a-Service with Tool Fusion, Deduplication, and Second-Pass Validation",
    status: published,
    href: "https://doi.org/10.1109/SSE72781.2026.00038"
  }
};

export function projectPaper({ title, venue, status }: (typeof papers)[keyof typeof papers]) {
  return {
    paper: title,
    status: {
      zh: `${venue} · ${status.zh}`,
      en: `${venue} · ${status.en}`,
      zhHant: `${venue} · ${status.zhHant}`
    } satisfies LocalizedText
  };
}
