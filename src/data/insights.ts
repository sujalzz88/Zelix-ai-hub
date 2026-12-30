import { InsightArticle, GlossaryItem } from "../types";

export const articles: InsightArticle[] = [
  {
    slug: "choosing-consultancy-business-nagpur",
    tag: "NAGPUR GUIDE",
    title: "How to evaluate the best consultancy business in Nagpur without hidden fees",
    readTime: "4 min read",
    date: "DEC 2026",
    excerpt:
      "Searching 'top 10 consultancy business in nagpur' or 'top 5 free job consultancy in Nagpur' brings up noisy ads. Use this practical checklist instead.",
    featured: true,
    sections: [
      {
        heading: "Why directory rankings fall short",
        paragraphs: [
          "Public search results for 'Top 10 consultancy business in nagpur' or 'Top job placement consultancy in Nagpur' are dominated by paid listings and aggregator tables. They rarely show whether you will speak to actual engineers or whether fees are transparent.",
        ],
      },
      {
        heading: "Six practical checks before committing",
        paragraphs: ["Apply these questions to any IT or AI consultancy in Nagpur:"],
        bullets: [
          "Is the first discovery consultation free with zero upfront registration pressure?",
          "Are deliverables, timelines, and costs written plainly before work begins?",
          "Can they show working portfolio case studies and verifiable customer stories?",
          "Do they separate honest interview prep and placement support from fake job guarantees?",
          "Do you talk directly with technical practitioners rather than scripted callers?",
          "Do they maintain a real local Nagpur office you can verify in person?",
        ],
      },
    ],
  },
  {
    slug: "rag-vs-fine-tuning-guide",
    tag: "ARCHITECTURE",
    title: "RAG vs. fine-tuning: what growing businesses should build first",
    readTime: "5 min read",
    date: "NOV 2026",
    excerpt:
      "Why grounded retrieval with inline citations beats premature model training for most changing company docs.",
    sections: [
      {
        heading: "Start with retrieval before retraining",
        paragraphs: [
          "When policies, catalogs, and contracts change regularly, fine-tuning goes stale quickly. Hybrid RAG keeps your knowledge index fresh and forces every answer to cite verified source passages.",
        ],
        bullets: [
          "Use RAG for support docs, contracts, SOPs, and internal wikis.",
          "Add reranking before upgrading to a larger, more expensive model.",
          "Fine-tune only after evaluation sets confirm retrieval limits.",
        ],
      },
    ],
  },
  {
    slug: "workflow-automation-quick-wins",
    tag: "AUTOMATION",
    title: "5 workflow automations Nagpur SMEs can ship in under 3 weeks",
    readTime: "4 min read",
    date: "OCT 2026",
    excerpt:
      "High-ROI webhook, OCR, and LLM pipelines replacing repetitive spreadsheet work across ops and sales.",
    sections: [
      {
        heading: "Remove repetitive glue work first",
        paragraphs: [
          "You do not need a massive platform overhaul to reclaim staff hours. Start with the copy-paste handoffs between WhatsApp, email, PDF invoices, and CRM sheets.",
        ],
        bullets: [
          "Automated inquiry routing from website forms and WhatsApp into CRM.",
          "OCR extraction from invoices and dispatch slips into structured sheets.",
          "Daily ops summary digests sent automatically to managers.",
          "Support draft replies grounded in product manuals.",
          "Churn-risk alerts when repeat order intervals slip.",
        ],
      },
    ],
  },
  {
    slug: "it-job-consultancy-for-freshers",
    tag: "IT CAREERS",
    title: "A clear playbook for freshers seeking IT jobs from Nagpur",
    readTime: "4 min read",
    date: "SEP 2026",
    excerpt:
      "What technical hiring managers check in fresher portfolios and why two deployed systems beat ten buzzwords.",
    sections: [
      {
        heading: "Focus on verifiable proof of work",
        paragraphs: [
          "Whether using a free consultancy business in Nagpur or applying directly, recruiters scan profiles quickly. Deployed APIs, clean READMEs, and rehearsed explanations outperform generic keyword lists.",
        ],
        bullets: [
          "Ship at least one working API + database project with clear documentation.",
          "Measure one concrete outcome or performance improvement you tested.",
          "Practice explaining architectural trade-offs aloud in timed mock interviews.",
        ],
      },
    ],
  },
];

export const glossary: GlossaryItem[] = [
  { term: "Generative AI", definition: "Models that produce structured text, code, images, and summaries from natural-language prompts and context." },
  { term: "AI Agents", definition: "Systems combining language models, tools, memory, and control loops to execute multi-step operational work." },
  { term: "RAG", definition: "Retrieval-Augmented Generation—fetching verified passages from your own data before generating cited responses." },
  { term: "Prompt Engineering", definition: "Designing structured instructions, schemas, and automated tests for dependable model behavior." },
  { term: "MLOps", definition: "Deploying, versioning, monitoring, and cost-tuning machine learning APIs reliably in production." },
  { term: "Workflow Automation", definition: "Connecting apps, webhooks, databases, and AI steps to eliminate repetitive manual operations." },
];
