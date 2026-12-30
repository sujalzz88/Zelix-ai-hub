import { ProjectCaseStudy } from "../types";

export const projects: ProjectCaseStudy[] = [
  {
    id: "autonomous-support-agents",
    title: "Autonomous Customer Support Agent Team",
    badge: "AI AGENTS",
    category: "AI Agents",
    clientType: "Support Operations",
    summary:
      "CrewAI and LangChain agent team that reads manuals, verifies warranty status in PostgreSQL, and drafts policy-checked replies.",
    challenge:
      "Support agents spent excessive time cross-checking warranty tables and PDF manuals for repetitive tier-1 inquiries, creating backlog spikes.",
    solution:
      "Designed a two-tier collaborative workflow: one lookup agent queries verified records and documentation while a reviewer drafts responses and flags edge cases for humans.",
    pipelineSteps: [
      "Ticket intake & intent classification",
      "PostgreSQL warranty lookup + doc retrieval",
      "Policy-checked reply draft generation",
      "Human escalation queue for edge cases",
    ],
    technologies: ["CrewAI", "LangChain", "Google Gemini", "PostgreSQL"],
    impactHeadline: "85% faster responses",
    impactDetail: "Reported 85% reduction in response latency and 60% automation of routine tier-1 inquiries.",
    codeFilename: "support_crew.py",
    codeSnippet: `from crewai import Agent, Crew, Task

lookup = Agent(role="Warranty Lookup", goal="Verify policy status accurately")
writer = Agent(role="Reply Specialist", goal="Draft clear, cited responses")

crew = Crew(agents=[lookup, writer], tasks=[verify_task, reply_task])
result = crew.kickoff()`,
  },
  {
    id: "enterprise-multi-source-rag",
    title: "Enterprise Multi-Source RAG Pipeline",
    badge: "RAG SYSTEMS",
    category: "RAG Systems",
    clientType: "Compliance & Ops",
    summary:
      "Hybrid search and reranking engine parsing PDFs, Word docs, sites, and SQL schemas into cited answers via FastAPI.",
    challenge:
      "Staff struggled to locate exact compliance clauses distributed across hundreds of static files and internal wikis.",
    solution:
      "Built an automated ingestion pipeline with hierarchical chunking, ChromaDB vector indexing, and Cohere reranking behind an authenticated API.",
    pipelineSteps: [
      "Multi-format parsing & metadata tagging",
      "Hybrid dense + keyword indexing",
      "Cross-encoder reranking filter",
      "Citation-backed FastAPI response",
    ],
    technologies: ["LlamaIndex", "ChromaDB", "Cohere Rerank", "FastAPI"],
    impactHeadline: "Zero unverified claims",
    impactDetail: "Answers internal compliance questions with inline document citations rather than ungrounded guesses.",
    codeFilename: "rag_service.py",
    codeSnippet: `from llama_index.core import VectorStoreIndex, SimpleDirectoryReader

docs = SimpleDirectoryReader("./knowledge").load_data()
index = VectorStoreIndex.from_documents(docs)
query_engine = index.as_query_engine(similarity_top_k=5)`,
  },
  {
    id: "industrial-defect-detection",
    title: "Intelligent Defect Detection System",
    badge: "VISION",
    category: "Computer Vision",
    clientType: "Manufacturing QA",
    summary:
      "Real-time camera inspection model flagging micro-fractures in automotive components along fast-moving assembly lines.",
    challenge:
      "Manual visual inspection missed subtle surface fractures during high-speed production runs.",
    solution:
      "Trained a custom YOLOv8 detector in PyTorch wired to GStreamer and OpenCV camera feeds for instant operator alerts and QA logs.",
    pipelineSteps: [
      "RTSP camera stream ingestion",
      "Frame ROI preprocessing",
      "YOLOv8 defect inference",
      "Real-time alert & audit capture",
    ],
    technologies: ["PyTorch", "YOLOv8", "OpenCV", "GStreamer"],
    impactHeadline: "99.4% detection rate",
    impactDetail: "Reached 99.4% defect tracking efficiency across industrial line evaluation runs.",
    codeFilename: "defect_stream.py",
    codeSnippet: `from ultralytics import YOLO

model = YOLO("custom_defect_weights.pt")
for result in model.predict(source="conveyor_cam_01.mp4", conf=0.45, stream=True):
    process_detections(result.boxes)`,
  },
  {
    id: "customer-churn-predictor",
    title: "Dynamic Customer Churn Predictor",
    badge: "PREDICTIVE",
    category: "Predictive Analytics",
    clientType: "Nagpur Retail Client",
    summary:
      "XGBoost retention scoring pipeline combining transaction velocity, care logs, and SHAP explanations for account outreach.",
    challenge:
      "Regional retail accounts only caught customer drop-off weeks after repeat purchase intervals had already stalled.",
    solution:
      "Engineered behavioral features in Pandas, trained an explainable XGBoost model, and synced prioritized outreach lists back to ops.",
    pipelineSteps: [
      "Transaction & support log aggregation",
      "Behavioral feature extraction",
      "XGBoost scoring + SHAP reasons",
      "Targeted retention trigger list",
    ],
    technologies: ["Scikit-Learn", "XGBoost", "Pandas", "SHAP"],
    impactHeadline: "22% lower churn",
    impactDetail: "Helped a Nagpur-based retail client reduce churn by 22% over three months.",
    codeFilename: "churn_model.py",
    codeSnippet: `import xgboost as xgb
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y)
clf = xgb.XGBClassifier(eval_metric="logloss").fit(X_train, y_train)`,
  },
  {
    id: "ai-legal-contract-assistant",
    title: "AI Legal Assistant & Contract Summarizer",
    badge: "LEGAL AI",
    category: "Legal AI",
    clientType: "Advisory Firms",
    summary:
      "Long-context contract reviewer extracting non-compete, indemnity, and liability risks from 100+ page agreements.",
    challenge:
      "First-pass contract audits consumed roughly 6 hours per commercial agreement for local consultancy teams.",
    solution:
      "Paired layout-preserving PDF extraction with Gemini long-context clause checklists to output crisp risk briefs in minutes.",
    pipelineSteps: [
      "PDF layout & table extraction",
      "Clause segmentation & tagging",
      "Risk rubric comparison",
      "Plain-language summary export",
    ],
    technologies: ["Google Gemini", "LlamaIndex", "Streamlit", "PDFPlumber"],
    impactHeadline: "6 hrs → < 3 min",
    impactDetail: "Compressed first-pass contract auditing from ~6 hours to under 3 minutes.",
    codeFilename: "clause_review.ts",
    codeSnippet: `const res = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: \`Flag non-compete or liability risks:\\n\${clauseText}\`,
});`,
  },
  {
    id: "healthcare-prescription-ocr",
    title: "Diagnostic Assist & Healthcare OCR",
    badge: "HEALTHCARE",
    category: "Healthcare AI",
    clientType: "Regional Clinics",
    summary:
      "Document reader converting scanned prescriptions and lab sheets into FHIR-aligned structured records with checks.",
    challenge:
      "Manual transcription of handwritten slips introduced frequent clerical mistakes and slowed clinical filing.",
    solution:
      "Combined image preprocessing, OCR, and Hugging Face entity extraction inside a FastAPI microservice for clinician verification.",
    pipelineSteps: [
      "Image cleanup & contrast normalization",
      "OCR text extraction",
      "Medical entity structuring",
      "FHIR JSON + clinician review",
    ],
    technologies: ["Hugging Face", "Tesseract OCR", "FastAPI", "Uvicorn"],
    impactHeadline: "94% fewer errors",
    impactDetail: "Cut transcription mistakes by 94% during regional wellness pilot testing.",
    codeFilename: "ocr_pipeline.py",
    codeSnippet: `import pytesseract
from PIL import Image

img = Image.open("prescription_scan.png").convert("L")
text = pytesseract.image_to_string(img)`,
  },
  {
    id: "algorithmic-fraud-detector",
    title: "Algorithmic Fraud & Anomaly Detector",
    badge: "FINANCE AI",
    category: "Finance AI",
    clientType: "Financial Ops",
    summary:
      "Isolation Forest anomaly engine monitoring live ledger streams to flag unusual billing spikes immediately.",
    challenge:
      "Static rules missed evolving fraud patterns while flooding analysts with distracting false alerts.",
    solution:
      "Streamed events over Kafka into an Isolation Forest scorer connected to InfluxDB and Grafana alert rules.",
    pipelineSteps: [
      "Kafka transaction event stream",
      "Rolling velocity feature lookup",
      "Isolation Forest anomaly scoring",
      "Grafana alert & analyst review",
    ],
    technologies: ["Scikit-Learn", "Kafka", "InfluxDB", "Grafana"],
    impactHeadline: "0.05% false alarms",
    impactDetail: "Flagged outlier transactions with a 0.05% false positive rate in controlled testing.",
    codeFilename: "fraud_detect.py",
    codeSnippet: `from sklearn.ensemble import IsolationForest

detector = IsolationForest(contamination=0.01, random_state=42)
detector.fit(transaction_features)
outliers = detector.predict(latest_batch)`,
  },
];
