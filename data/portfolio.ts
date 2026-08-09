export type CaseStudy = { id: string; number: string; title: string; eyebrow: string; problem: string; approach: string; tools: string[]; output: string; value: string; flow: string[] };

export const capabilities = [
  { no: "01", title: "FP&A & Financial Analysis", items: ["Budgeting & forecasting", "Variance analysis", "KPI reporting", "Financial modelling"] },
  { no: "02", title: "Investment Research", items: ["Equity research", "Valuation", "Portfolio analysis", "Scenario analysis"] },
  { no: "03", title: "Controlling & Business Intelligence", items: ["Cost analysis", "Performance tracking", "Data validation", "Management insights"] },
  { no: "04", title: "Automation & AI", items: ["Excel / VBA & SQL", "Power Automate & n8n", "AI agents", "Automated reporting"] },
];

export const caseStudies: CaseStudy[] = [
  { id: "reporting", number: "01", title: "Finance reporting automation", eyebrow: "Reporting system", problem: "Finance data is often distributed across source systems, spreadsheets and reporting cycles.", approach: "Designed a structured path from data extraction through transformation to decision-ready reporting.", tools: ["SAP", "Excel", "SQL", "Power BI"], output: "A repeatable reporting workflow and management view.", value: "Designed to reduce manual reconciliation and improve reporting consistency.", flow: ["SAP / Excel / SQL", "Transform", "Automate", "Power BI", "Decision"] },
  { id: "fpa", number: "02", title: "FP&A performance cockpit", eyebrow: "Illustrative dashboard", problem: "Decision-makers need a concise view of performance, drivers and forecast movement.", approach: "Modelled the relationship between revenue, cost base, EBITDA and plan variance in one decision layer.", tools: ["Excel", "Power BI", "SQL"], output: "An illustrative management dashboard with period, plan and variance lenses.", value: "Demonstration using illustrative data — not a record of employer performance.", flow: ["Actuals", "Budget", "Forecast", "Variance", "Actions"] },
  { id: "valuation", number: "03", title: "Investment research & valuation", eyebrow: "Research workflow", problem: "An investment view needs traceable links between filings, assumptions, valuation and thesis.", approach: "Structured financial statement review, scenario analysis and valuation outputs around explicit assumptions.", tools: ["Bloomberg", "Excel", "Financial Modelling"], output: "A research-ready valuation framework and investment thesis.", value: "Supports disciplined scenario comparison; illustrative demonstration only.", flow: ["Company data", "Financials", "Valuation", "Scenarios", "Thesis"] },
  { id: "agent", number: "04", title: "AI finance agent", eyebrow: "Conceptual proof of concept", problem: "Recurring financial documents and variance commentary can consume valuable analyst attention.", approach: "Designed a human-in-the-loop workflow that extracts, classifies, analyses and drafts an explanation.", tools: ["LLM workflows", "AI agents", "Power Automate"], output: "A conceptual management-ready narrative with approval built in.", value: "Proof of concept — AI is a layer in the finance workflow, not an uncontrolled decision maker.", flow: ["Documents", "AI agent", "Tools", "Analysis", "Human approval"] },
  { id: "n8n", number: "05", title: "n8n workflow orchestration", eyebrow: "Automation architecture", problem: "A finance workflow may require scheduled data, logic, approvals and distribution across tools.", approach: "Mapped an event-driven orchestration pattern with clear validation gates.", tools: ["n8n", "SQL", "AI automation"], output: "An interactive conceptual workflow architecture.", value: "Demonstration architecture designed for auditable automation.", flow: ["Trigger", "n8n", "Retrieve", "AI logic", "Notify"] },
];

export const experience = [
  { period: "Mar 2026 — Sep 2026", company: "DHL Research & Innovation GmbH", role: "Intern — Finance & Global Cost Controlling", place: "Bonn, Germany", focus: ["Cost controlling", "Reporting structures", "Finance data"] },
  { period: "Feb 2025 — Jan 2026", company: "Zooplus", role: "Working Student — Financial Planning & Analysis", place: "Munich, Germany", focus: ["Planning cycles", "Performance reporting", "Business partnering"] },
  { period: "Aug 2023 — Aug 2024", company: "Freelance", role: "Research Analyst", place: "Remote", focus: ["Financial research", "Valuation", "Investment theses"] },
  { period: "Jul 2022 — Jul 2023", company: "Hexagon Research", role: "Assistant Investment Officer", place: "Mumbai, India", focus: ["Markets research", "Portfolio analysis", "Investment support"] },
];

export const technology = [
  ["Finance", "Excel", "Financial Modelling", "SAP / S/4HANA", "Bloomberg"],
  ["Data & BI", "SQL", "Power BI", "Tableau"],
  ["Automation", "VBA", "Power Automate", "n8n"],
  ["AI", "AI Agents", "LLM workflows", "AI automation"],
  ["Productivity", "PowerPoint", "SharePoint"],
];
