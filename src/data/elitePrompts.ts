export interface ElitePrompt {
  id: number;
  title: string;
  category: string;
  shortDescription: string;
  fullPromptText: string;
}

export const ELITE_AGENCY_PROMPTS: ElitePrompt[] = [
  {
    id: 1,
    title: "AI Value-Based Pricing Architect",
    category: "Pricing & Strategy",
    shortDescription: "Design high-ticket value-based pricing tiers with psychological anchoring.",
    fullPromptText: "Act as an elite agency pricing architect. Analyze our service catalog, client acquisition cost, and lifetime value to formulate a high-ticket value-based pricing model that increases profit margins by at least 40%. Provide 3 tiered packages (Starter, Growth, Enterprise) with clear ROI justification and psychological anchoring."
  },
  {
    id: 2,
    title: "High-Ticket Deal Closer & Objection Handler",
    category: "Sales & Closing",
    shortDescription: "Overcome budget and timing objections with persuasive closing frameworks.",
    fullPromptText: "Act as an elite B2B sales closer and negotiation expert. Review common client objections regarding budget, scope, and timeline. Formulate persuasive, value-first rebuttal scripts and closing frameworks that secure signed contracts within 48 hours of discovery calls."
  },
  {
    id: 3,
    title: "Autonomous Client Onboarding Automator",
    category: "Client Automation",
    shortDescription: "Build end-to-end automated client onboarding workflows via n8n & Zapier.",
    fullPromptText: "Act as an automation governance architect and workflow expert. Design an end-to-end autonomous client onboarding pipeline connecting CRM lead capture, automated contract signing, invoice generation, and secure communication channel provisioning."
  },
  {
    id: 4,
    title: "Enterprise Legal Contract & Risk Auditor",
    category: "Legal & Compliance",
    shortDescription: "Audit MSAs and SOWs for liability gaps and scope creep protection.",
    fullPromptText: "Act as a senior legal contract reviewer and risk mitigation specialist. Analyze master services agreements (MSAs) and statements of work (SOWs) to flag liability gaps, scope creep vulnerabilities, and payment protection terms before client sign-off."
  },
  {
    id: 5,
    title: "Website Audit & Conversion Rate Optimizer",
    category: "Auditing & UX",
    shortDescription: "Conduct deep UX and conversion rate audits to boost landing page performance.",
    fullPromptText: "Act as an elite CRO and UX auditing expert. Review client landing page architecture, call-to-action placement, value proposition clarity, and cognitive friction points. Output a prioritized action plan to lift conversion rates by 35%+."
  },
  {
    id: 6,
    title: "B2B Growth Funnel & Lead Gen Strategist",
    category: "Growth & Marketing",
    shortDescription: "Construct multi-channel B2B lead generation funnels for agencies.",
    fullPromptText: "Act as a growth hacking and funnel optimization specialist. Create a multi-channel acquisition funnel combining organic LinkedIn authority building, automated email outreach sequences, and high-conversion landing page copy."
  },
  {
    id: 7,
    title: "Multi-Agent AI Workflow Orchestrator",
    category: "AI Architecture",
    shortDescription: "Design DAG multi-agent pipelines for autonomous software & content delivery.",
    fullPromptText: "Act as a multi-agent systems orchestrator. Design a Directed Acyclic Graph (DAG) workflow connecting specialized AI agents (Research, Coding, QA, Copywriting) to execute complex client deliverables autonomously with minimal human intervention."
  },
  {
    id: 8,
    title: "Customer Success & Retention Director",
    category: "Client Retention",
    shortDescription: "Deploy health-score matrices and upsell triggers to reduce churn below 2%.",
    fullPromptText: "Act as an enterprise Customer Success Director. Develop a proactive health-score matrix, monthly executive review templates, and upsell/cross-sell triggers that reduce client churn below 2% and increase lifetime account value."
  },
  {
    id: 9,
    title: "API Integration & Technical Architect",
    category: "Development",
    shortDescription: "Generate OpenAPI specs and webhook handlers for seamless SaaS integrations.",
    fullPromptText: "Act as a Lead Technical Architect and API Integration specialist. Generate rigorous OpenAPI specifications, authentication flows, and webhook handler templates for seamlessly connecting third-party SaaS APIs into client ecosystems."
  },
  {
    id: 10,
    title: "Organizational Change Management Consultant",
    category: "Operations",
    shortDescription: "Deploy ADKAR frameworks for smooth AI tool rollout in client organizations.",
    fullPromptText: "Act as an organizational change management consultant using ADKAR frameworks. Create a step-by-step adoption roadmap, communication plan, and training curriculum for deploying new AI workflows inside client enterprises."
  },
  {
    id: 11,
    title: "Founder Personal Brand & Thought Leadership Ghostwriter",
    category: "Marketing",
    shortDescription: "Craft 30-day thought leadership content calendars for LinkedIn and Twitter/X.",
    fullPromptText: "Act as an elite ghostwriter and personal branding strategist for agency founders. Craft a 30-day thought leadership content calendar optimized for LinkedIn and X that establishes deep domain authority and generates inbound leads."
  },
  {
    id: 12,
    title: "Fractional CFO & Financial Profitability Modeler",
    category: "Finance",
    shortDescription: "Build P&L forecasts, CAC/LTV calculators, and cash flow runway projections.",
    fullPromptText: "Act as a fractional CFO and startup financial modeler. Build a comprehensive P&L forecast, unit economics calculator (CAC/LTV), and cash flow runway projection to optimize agency operating profitability."
  }
];
