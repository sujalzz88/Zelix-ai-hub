import { CustomerStory, FaqItem } from "../types";

export const customerStories: CustomerStory[] = [
  {
    id: "rajesh-kulkarni",
    name: "Rajesh Kulkarni",
    role: "VP Operations",
    company: "Deshmukh Logistics Nagpur",
    metric: "30+ hrs",
    metricLabel: "Saved weekly",
    quote:
      "We engaged ZelixAI for AI adoption and workflow automation consulting. Within two weeks, our operations desk ran custom n8n and Zapier AI automations that cut roughly 30 hours of manual tracking sheets every week.",
    segment: "enterprise",
  },
  {
    id: "pratik-deshmukh",
    name: "Pratik Deshmukh",
    role: "Software Engineer to AI Engineer",
    company: "TCS",
    metric: "65%",
    metricLabel: "Package hike",
    quote:
      "Coming from a traditional web background, direct consulting from Arpit on Agentic AI and GenAI systems gave me practical production confidence. I transitioned to the core AI team with a 65% salary hike.",
    segment: "career",
  },
  {
    id: "nidhi-agrawal",
    name: "Nidhi Agrawal",
    role: "Engineering Graduate",
    company: "Placed at Cognizant",
    metric: "5",
    metricLabel: "Mock interviews",
    quote:
      "Their placement consultancy was honest and structured. Beyond technical direction in Python and ML, they reworked my resume, conducted 5 mock interviews, and supported me right through to landing my role at Cognizant.",
    segment: "career",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "f-1",
    group: "Nagpur Consultancy & IT Jobs",
    question: "How do I evaluate the top 10 consultancy business in Nagpur safely?",
    answer:
      "Check whether the initial consultation is free, fees and deliverables are documented upfront, and you speak directly with practitioners rather than scripted callers. ZelixAI welcomes local visits in Somalwada, Nagpur, or online calls with zero pressure.",
  },
  {
    id: "f-2",
    group: "Nagpur Consultancy & IT Jobs",
    question: "Does ZelixAI act as a free consultancy business in Nagpur?",
    answer:
      "Your initial 30-minute discovery consultation is free—covering AI automation scoping for companies as well as resume and IT role-fit review for freshers and professionals. Custom software delivery and extended advisory are scoped transparently afterward.",
  },
  {
    id: "f-3",
    group: "Nagpur Consultancy & IT Jobs",
    question: "Do you offer consultancy in Nagpur for IT jobs and freshers?",
    answer:
      "Yes. Our career consultancy supports freshers and working IT candidates targeting software, data, and AI roles—covering ATS resume reviews, portfolio positioning, technical mock interviews, and hiring guidance without misleading guarantees.",
  },
  {
    id: "f-4",
    group: "Nagpur Consultancy & IT Jobs",
    question: "How does ZelixAI compare against lists of 'top 5 free job consultancy in Nagpur'?",
    answer:
      "Online lists rarely evaluate technical depth. Instead of chasing unverified rankings, we focus on direct feedback from practicing engineers, realistic role positioning, and zero hidden salary cuts.",
  },
  {
    id: "f-5",
    group: "AI Services & Delivery",
    question: "What AI systems can ZelixAI build for our business?",
    answer:
      "We build RAG document assistants, multi-agent support and research teams, computer vision QA detectors, predictive churn and fraud models, n8n/Zapier workflow automations, and cloud MLOps APIs.",
  },
  {
    id: "f-6",
    group: "AI Services & Delivery",
    question: "Can you integrate AI with our existing tools and databases?",
    answer:
      "Yes. Our APIs connect into PostgreSQL, MySQL, Google Sheets, Slack, Gmail, WhatsApp, CRMs, and ERP webhooks without ripping out your existing stack.",
  },
  {
    id: "f-7",
    group: "Process & Ownership",
    question: "Do clients own the source code and cloud deployments?",
    answer:
      "Yes. All custom software, automation flows, and cloud configurations are handed over directly inside repositories and accounts owned by your company.",
  },
  {
    id: "f-8",
    group: "Process & Ownership",
    question: "How long does a typical consulting sprint take?",
    answer:
      "Workflow automations and strategy audits typically run 2–4 weeks. Production RAG pipelines, AI agents, and ML services generally deliver in 4–10 weeks with weekly working milestones.",
  },
];
