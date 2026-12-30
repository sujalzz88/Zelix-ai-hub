import { ServiceItem } from "../types";

export const services: ServiceItem[] = [
  {
    id: "ai-agents-development",
    title: "Autonomous AI Agents Development",
    shortTitle: "AI Agents",
    group: "AI & Agents",
    category: "Generative AI",
    timeline: "4–8 weeks",
    delivery: "Fixed-scope sprint",
    summary:
      "Tool-calling agents that query databases, read internal docs, draft responses, and resolve multi-step operational queues.",
    description:
      "We build dependable, permission-scoped software agents for support triage, research synthesis, and back-office execution. Every sensitive step can route through explicit human review, with full audit logging across tool calls.",
    deliverables: [
      "Role-scoped agent graph and tool-permission matrix",
      "Database, CRM, email, and webhook connectors",
      "Human-in-the-loop approval checkpoints",
      "Structured trace logs and fallback routing",
    ],
    outcomes: [
      "Faster tier-1 response turnaround across channels",
      "Automate repetitive lookups without losing tone or accuracy",
      "Complete audit trail on every decision step",
    ],
    stack: ["CrewAI", "LangChain", "LangGraph", "Google Gemini", "FastAPI"],
    codeFile: "support_agent.py",
    codeLang: "Python",
    codeSnippet: `from crewai import Agent, Crew, Task

triage = Agent(
    role="Support Triage",
    goal="Verify warranty records and draft cited replies",
    allow_delegation=False,
)

task = Task(
    description="Lookup order warranty and summarize policy match.",
    agent=triage,
)
result = Crew(agents=[triage], tasks=[task]).kickoff()`,
    faqs: [
      {
        q: "Can agents require human sign-off before sending replies?",
        a: "Yes. High-impact actions such as refunds, outbound emails, or legal notes can pause cleanly for one-click staff approval.",
      },
    ],
  },
  {
    id: "rag-llm-integration",
    title: "Generative AI & RAG Integration",
    shortTitle: "RAG & LLMs",
    group: "AI & Agents",
    category: "Generative AI",
    timeline: "4–6 weeks",
    delivery: "Sprint delivery",
    summary:
      "Grounded retrieval pipelines, citation-backed assistants, and structured extraction wired directly into your product or internal wiki.",
    description:
      "Replace fragile demo prompts with observable production pipelines. Using hybrid search, reranking, and strict evaluation harnesses, your team gets fast verifiable answers over PDFs, contracts, and internal databases.",
    deliverables: [
      "Multi-format document ingestion and hybrid vector indexing",
      "Cross-encoder reranking with inline source citations",
      "Versioned prompts and automated regression tests",
      "Token spend monitoring and caching layer",
    ],
    outcomes: [
      "Verifiable answers grounded in live internal records",
      "Predictable API latency and monthly inference budgets",
      "Safe refusal behavior when source evidence is missing",
    ],
    stack: ["Google Gemini", "OpenAI API", "LlamaIndex", "LangChain", "FastAPI"],
    codeFile: "rag_query.py",
    codeLang: "Python",
    codeSnippet: `from llama_index.core import VectorStoreIndex, SimpleDirectoryReader

docs = SimpleDirectoryReader("./policies").load_data()
index = VectorStoreIndex.from_documents(docs)
engine = index.as_query_engine(similarity_top_k=5)

answer = engine.query("Summarize vendor indemnity limits.")`,
    faqs: [
      {
        q: "Can models run privately inside our cloud?",
        a: "Yes. When compliance requires data residency, we deploy open-weight Hugging Face models inside your private VPC.",
      },
    ],
  },
  {
    id: "agentic-architectures",
    title: "Multi-Agent Workflow Architectures",
    shortTitle: "Agentic Systems",
    group: "AI & Agents",
    category: "Generative AI",
    timeline: "6–8 weeks",
    delivery: "Architecture + build",
    summary:
      "Stateful, cyclical agent graphs using LangGraph and AutoGen with retry loops, verification gates, and persistent memory.",
    description:
      "Single linear prompts break down on complex workflows. We design graph-based state machines where specialist nodes verify outputs, self-correct malformed payloads, and escalate true edge cases cleanly.",
    deliverables: [
      "Stateful routing graph and failure-mode specification",
      "Verification and self-correction execution loops",
      "Checkpointed relational memory persistence",
      "Staging load-test report and handover runbook",
    ],
    outcomes: [
      "Dependable orchestration for multi-department operations",
      "Graceful recovery from API timeouts or bad tool output",
      "Modular graphs your engineers can extend safely",
    ],
    stack: ["LangGraph", "AutoGen", "Python", "AWS Cloud"],
    codeFile: "graph_flow.py",
    codeLang: "Python",
    codeSnippet: `from langgraph.graph import StateGraph, END

graph = StateGraph(dict)
graph.add_node("retrieve", retrieve_context)
graph.add_node("verify", verify_citations)
graph.add_edge("retrieve", "verify")
graph.add_conditional_edges("verify", check_confidence, {"ok": END, "retry": "retrieve"})
app = graph.compile()`,
    faqs: [
      {
        q: "When should we use LangGraph over basic automation?",
        a: "Choose stateful graphs when tasks involve branching decisions, iterative reviews, or multi-step verification across external tools.",
      },
    ],
  },
  {
    id: "machine-learning-systems",
    title: "Machine Learning & Vision Systems",
    shortTitle: "ML & Vision",
    group: "Data & Cloud",
    category: "AI Systems",
    timeline: "6–10 weeks",
    delivery: "End-to-end build",
    summary:
      "Custom predictive models for churn, demand forecasting, fraud anomalies, OCR, and factory defect detection.",
    description:
      "Not every problem needs a large language model. We engineer classical ML and deep learning systems backed by cross-validation, SHAP explainability, and containerized inference APIs built for production reliability.",
    deliverables: [
      "Reproducible feature pipeline and experiment tracking",
      "Validated model artifacts with SHAP explanations",
      "Containerized inference service with REST endpoints",
      "Drift monitoring and retraining schedule docs",
    ],
    outcomes: [
      "Measurable drops in churn, manual OCR errors, or missed defects",
      "Auditable predictions operations teams understand",
      "Production services free of fragile notebook code",
    ],
    stack: ["PyTorch", "TensorFlow", "Hugging Face", "Python", "FastAPI"],
    codeFile: "predict_churn.py",
    codeLang: "Python",
    codeSnippet: `import xgboost as xgb
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y)
model = xgb.XGBClassifier(eval_metric="logloss")
model.fit(X_train, y_train)`,
    faqs: [
      {
        q: "How do you prove model quality before rollout?",
        a: "Every model is validated on historical holdouts and run in shadow mode alongside existing decisions before cutover.",
      },
    ],
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation & Data Pipelines",
    shortTitle: "Automation & Data",
    group: "Data & Cloud",
    category: "Automation",
    timeline: "2–4 weeks",
    delivery: "Rapid implementation",
    summary:
      "Connect LLMs, n8n, Zapier, SQL, WhatsApp, Gmail, and Sheets to remove hours of manual tracking every week.",
    description:
      "We map repetitive operational glue work across sales, logistics, and finance, then ship reliable webhook automations, ETL connectors, and executive KPI views owned completely under your company accounts.",
    deliverables: [
      "Process bottleneck audit and automation blueprint",
      "Production n8n / webhook / Python worker workflows",
      "Retry queues and error alerts with zero silent drops",
      "Admin ownership handover and concise docs",
    ],
    outcomes: [
      "Dozens of team hours saved weekly on spreadsheets",
      "Faster inquiry routing and clean CRM records",
      "Fewer manual copy-paste reporting errors",
    ],
    stack: ["Python", "OpenAI API", "Google Gemini", "FastAPI"],
    codeFile: "webhook_sync.py",
    codeLang: "Python",
    codeSnippet: `from fastapi import FastAPI

app = FastAPI()

@app.post("/webhook/lead")
async def route_lead(payload: dict):
    category = classify_intent(payload["message"])
    await push_to_crm(payload, category)
    return {"status": "routed", "category": category}`,
    faqs: [
      {
        q: "Do we keep full ownership of automated workflows?",
        a: "Yes. Every workflow, credential, and script lives inside accounts owned directly by your organization.",
      },
    ],
  },
  {
    id: "cloud-ai-mlops",
    title: "Cloud AI Infrastructure & MLOps",
    shortTitle: "Cloud & MLOps",
    group: "Data & Cloud",
    category: "Cloud",
    timeline: "4–8 weeks",
    delivery: "Infrastructure sprint",
    summary:
      "Deploy, autoscale, secure, and monitor AI APIs across AWS SageMaker, Google Cloud Vertex AI, and Docker.",
    description:
      "Getting prototypes off local laptops is where most initiatives stall. We containerize services, wire CI/CD pipelines, set GPU scaling budgets, and add latency, error, and token-spend observability.",
    deliverables: [
      "Dockerized APIs with staging and CI/CD pipelines",
      "AWS or Google Cloud deployment architecture",
      "Latency, error, and cost alerting dashboards",
      "Zero-downtime rollback and security checklist",
    ],
    outcomes: [
      "Predictable uptime under real user traffic",
      "Controlled monthly cloud and model API spend",
      "Clean handover to internal engineering teams",
    ],
    stack: ["AWS Cloud", "Google Cloud", "FastAPI", "Docker", "PyTorch"],
    codeFile: "deploy_api.yaml",
    codeLang: "YAML",
    codeSnippet: `services:
  inference-api:
    build: .
    ports: ["8080:8080"]
    env_file: [.env]
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/health"]`,
    faqs: [
      {
        q: "Do you support both AWS and Google Cloud?",
        a: "Yes. We deliver on AWS (ECS, SageMaker, Lambda) as well as Google Cloud (Cloud Run, Vertex AI).",
      },
    ],
  },
  {
    id: "ai-strategy-advisory",
    title: "AI Strategy & Business Advisory",
    shortTitle: "AI Advisory",
    group: "Consultancy Nagpur",
    category: "Consultancy",
    timeline: "2–3 weeks",
    delivery: "Advisory engagement",
    summary:
      "Start with a free 30-minute discovery call to assess bottlenecks, data readiness, and realistic ROI before committing budget.",
    description:
      "Practical consultancy in Nagpur and remotely for founders and operations leaders evaluating AI. We translate vague AI goals into a costed technical scope with build-vs-buy guidance.",
    deliverables: [
      "Free 30-minute initial discovery consultation",
      "Data readiness and workflow feasibility brief",
      "Build-vs-buy stack recommendation",
      "Phased rollout timeline and budget estimate",
    ],
    outcomes: [
      "Avoid low-ROI experiments and unnecessary SaaS sprawl",
      "Clear engineering roadmap ready to execute",
      "Direct practitioner input without sales fluff",
    ],
    stack: ["Google Gemini", "OpenAI API", "AWS Cloud", "Google Cloud"],
    codeFile: "audit_scope.json",
    codeLang: "JSON",
    codeSnippet: `{
  "engagement": "AI Strategy & Feasibility Audit",
  "initial_call": "Free (30 min)",
  "outputs": ["workflow_map", "stack_plan", "roi_estimate"],
  "location": "Somalwada, Nagpur / Remote"
}`,
    faqs: [
      {
        q: "Is the initial consultation really free?",
        a: "Yes. Your first 30-minute discovery session carries zero cost and zero obligation.",
      },
    ],
  },
  {
    id: "it-career-placement-consultancy",
    title: "IT Job Placement & Career Consultancy",
    shortTitle: "IT Placement Advisory",
    group: "Consultancy Nagpur",
    category: "Career Consultancy",
    timeline: "Free intro call + plan",
    delivery: "Nagpur office & online",
    summary:
      "Transparent consultancy in Nagpur for freshers and IT job seekers—ATS resume review, portfolio direction, and mock interviews.",
    description:
      "Built for people searching for a reliable consultancy in Nagpur for IT jobs or freshers without hidden registration traps. We review your real technical foundation, strengthen your resume and deployed portfolio, run structured mock interviews, and guide hiring applications honestly.",
    deliverables: [
      "Free initial 1-on-1 career and market-readiness review",
      "ATS-aligned resume and project portfolio feedback",
      "Technical and HR mock interviews with written notes",
      "Role-fit referrals and Nagpur/remote hiring guidance",
    ],
    outcomes: [
      "Focused target-role plan matched to actual skills",
      "Stronger technical interview readiness",
      "Honest advice with zero false guarantee gimmicks",
    ],
    stack: ["Python", "SQL", "Generative AI", "Cloud APIs"],
    codeFile: "career_checklist.json",
    codeLang: "JSON",
    codeSnippet: `{
  "session_01": "Free background & role-fit review",
  "session_02": "ATS resume & project repo audit",
  "session_03": "Timed technical mock interviews",
  "target": "IT, Data & AI roles (Nagpur / Remote)"
}`,
    faqs: [
      {
        q: "Do you charge upfront for the first career consultation?",
        a: "No. The initial discovery and resume direction session in Nagpur or online is free.",
      },
      {
        q: "Do you promise a guaranteed job offer?",
        a: "No ethical consultancy blindly guarantees third-party offers. We give practical preparation, portfolio feedback, and honest hiring guidance.",
      },
    ],
  },
];
