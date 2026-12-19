import type { CaseStudy, InsightArticle, ModalContent, PageRoute } from '../types';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  'vision-mission': '/vision-mission',
  solutions: '/solutions',
  'ai-development': '/solutions/ai-development',
  'ml-analytics': '/solutions/ml-analytics',
  'ai-automation': '/solutions/ai-automation',
  projects: '/projects',
  insights: '/insights',
  contact: '/contact',
};

export const PATH_TO_ROUTE: Record<string, PageRoute> = Object.entries(ROUTE_PATHS).reduce(
  (acc, [route, path]) => {
    acc[path] = route as PageRoute;
    return acc;
  },
  {} as Record<string, PageRoute>
);

export const NETWORK_PARTNERS = [
  'Monash University',
  'University of Warwick',
  'Universitas Gadjah Mada',
  'Kemdikbudristek RI',
  'Enterprise Partners',
];

export const MISSION_PILLARS = [
  {
    number: '01',
    color: 'text-[#001A53]',
    title: 'Applied Enterprise AI Systems',
    description:
      'Architect custom RAG pipelines, predictive models, and decision-support tools integrated seamlessly into existing ERP and web infrastructure.',
  },
  {
    number: '02',
    color: 'text-[#1D4ED8]',
    title: 'Rigorous Data Engineering',
    description:
      'Establish clean, normalized data lakes and automated ETL pipelines so machine learning models operate on verified ground truth.',
  },
  {
    number: '03',
    color: 'text-[#001A53]',
    title: 'Talent & Research Acceleration',
    description:
      'Bridge university research with live industrial AI challenges through 900-hour project-based fellowships and international academic partnerships.',
  },
  {
    number: '04',
    color: 'text-[#1D4ED8]',
    title: 'Security-First Automation',
    description:
      'Protect every automated workflow with continuous penetration testing, role-based access control, and encrypted API gateways.',
  },
];

export const RAG_LAYERS = [
  {
    layer: 'LAYER 01',
    title: 'Document Ingestion',
    description:
      'Chunking, OCR extraction, and PII redaction across PDFs, SOPs, and internal databases.',
    dark: false,
  },
  {
    layer: 'LAYER 02',
    title: 'Hybrid Vector Index',
    description:
      'Dense semantic embeddings paired with BM25 keyword retrieval for high-recall grounding.',
    dark: false,
  },
  {
    layer: 'LAYER 03',
    title: 'Guardrail Inference',
    description:
      'Role-based access filtering and strict prompt-injection defense before model generation.',
    dark: false,
  },
  {
    layer: 'LAYER 04',
    title: 'Verified Output',
    description:
      'Inline source citations, confidence scoring, and real-time latency telemetry.',
    dark: true,
  },
];

export const ANALYTICS_STACK = [
  { name: 'Python & Scikit-Learn / XGBoost', role: 'Modeling' },
  { name: 'Power BI & Looker Studio', role: 'BI Dashboards' },
  { name: 'PostgreSQL & Cloud Warehouses', role: 'Data Layer' },
];

export const AUTOMATION_MODULES = [
  {
    id: 'parsing',
    title: 'Intelligent Document Parsing',
    description:
      'Automated extraction and validation of invoices, purchase orders, and compliance forms directly into your ERP.',
  },
  {
    id: 'triage',
    title: '24/7 RAG Support Triage',
    description:
      'Instant customer query resolution grounded in live inventory and policy docs, with seamless human escalation.',
  },
  {
    id: 'orchestration',
    title: 'Cross-System API Orchestration',
    description:
      'Event-driven webhooks connecting CRM, QRIS payment gateways, and reporting pipelines without manual CSV exports.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'jabodetabek-property',
    category: 'Predictive ML',
    tagLabel: 'Flagship Case Study',
    title: 'Jabodetabek Property Valuation Intelligence',
    summary:
      'CRISP-DM predictive pricing engine and interactive Looker Studio dashboard analyzing 11,338 Greater Jakarta real estate listings.',
    image: '/assets/vinix/featured-monitor.jpg',
    featured: true,
    metrics: [
      { value: '11,338', label: 'Listings Modeled' },
      { value: '93.3%', label: 'Competency Score' },
    ],
    modal: {
      badge: 'Flagship Case Study',
      title: 'Jabodetabek Property Valuation Intelligence',
      subtitle: 'CRISP-DM Predictive Modeling & RAG Pricing Benchmark',
      image: '/assets/vinix/featured-monitor.jpg',
      metrics: [
        { value: '11,338', label: 'Listings Modeled' },
        { value: '93.3%', label: 'Validation Benchmark' },
        { value: '< 1.2s', label: 'RAG Response Latency' },
      ],
      sections: [
        {
          heading: 'Business Challenge',
          body: 'Property analysts across Greater Jakarta needed reliable price benchmarking across heterogeneous listings spanning Jakarta, Bogor, Depok, Tangerang, and Bekasi without relying on manual spreadsheet estimation.',
        },
        {
          heading: 'Architecture & Methodology',
          body: 'Structured using the CRISP-DM framework with outlier cleansing, geospatial feature engineering, XGBoost ensemble regression, and a citation-backed RAG assistant connected to live Looker Studio telemetry dashboards.',
        },
        {
          heading: 'Verified Outcome',
          body: 'Delivered a 93.3% validation benchmark across production holdout sets with sub-1.2 second natural language retrieval for executive market briefings.',
        },
      ],
      actionLabel: 'Request Technical Brief',
      actionRoute: 'contact',
    },
  },
  {
    id: 'fintrack-ai',
    category: 'Automation',
    tagLabel: 'AI & AUTOMATION',
    title: 'FinTrack AI — Automated SME Finance',
    summary:
      'Digital cashflow classification and automated financial anomaly alerts for growing Indonesian enterprises.',
    image: '/assets/vinix/proj-fintrack.jpg',
    modal: {
      badge: 'AI & Automation',
      title: 'FinTrack AI — Automated SME Finance',
      subtitle: 'Automated Cashflow Categorization & Anomaly Detection',
      image: '/assets/vinix/proj-fintrack.jpg',
      metrics: [
        { value: '4.2×', label: 'Faster Reconciliation' },
        { value: '99.1%', label: 'Ledger Match Rate' },
      ],
      sections: [
        {
          heading: 'System Overview',
          body: 'FinTrack AI ingests bank mutations, digital invoices, and expense receipts via encrypted OCR pipelines to automatically categorize operational cashflow in real time.',
        },
        {
          heading: 'Guardrails & Anomaly Alerts',
          body: 'Statistical deviation detectors flag duplicate billing, unexpected vendor spikes, and tax-classification mismatches for human finance review before posting to the general ledger.',
        },
      ],
      actionLabel: 'Discuss Similar Workflow',
      actionRoute: 'contact',
    },
  },
  {
    id: 'omnichannel-qris-rag',
    category: 'RAG & LLM',
    tagLabel: 'RAG & COMMERCE',
    title: 'Omnichannel QRIS & RAG Knowledge Bot',
    summary:
      'Full-stack retail platform pairing instant QRIS settlement with a citation-grounded product availability assistant.',
    image: '/assets/vinix/proj-qris.jpg',
    modal: {
      badge: 'RAG & Commerce',
      title: 'Omnichannel QRIS & RAG Knowledge Bot',
      subtitle: 'Hybrid Semantic Search & Instant Payment Orchestration',
      image: '/assets/vinix/proj-qris.jpg',
      metrics: [
        { value: '68%', label: 'Faster Resolution' },
        { value: '24/7', label: 'Automated Triage' },
      ],
      sections: [
        {
          heading: 'Unified Knowledge & Commerce',
          body: 'Connects product catalogs, fulfillment SOPs, and stock availability tables into a hybrid vector-BM25 retrieval index so customers receive accurate answers with inline policy citations.',
        },
        {
          heading: 'Payment & Webhook Settlement',
          body: 'Webhook-driven QRIS confirmation links seamlessly reconcile order status and trigger automatic CRM updates without manual CSV handoffs.',
        },
      ],
      actionLabel: 'Explore AI Development',
      actionRoute: 'ai-development',
    },
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'hallucination-resistant-rag',
    topic: 'RAG Architecture',
    date: 'Dec 18, 2026',
    metaTag: 'Featured Research',
    title: 'Designing Hallucination-Resistant RAG Systems for Regulated Industries',
    summary:
      'How hybrid vector-BM25 retrieval and strict citation verification cut enterprise knowledge lookup latency by 68%.',
    image: '/assets/vinix/insight-keynote.jpg',
    featured: true,
    modal: {
      badge: 'Featured Research • RAG Architecture',
      title: 'Designing Hallucination-Resistant RAG Systems for Regulated Industries',
      subtitle: 'VINIX7 AI Innovation Hub Technical Paper',
      image: '/assets/vinix/insight-keynote.jpg',
      sections: [
        {
          heading: 'Executive Abstract',
          body: 'Enterprise deployments in finance, real estate, and public policy cannot tolerate unverified model claims. Our four-layer reference architecture enforces document lineage tracking, role-based access filtering, and inline source verification before any response reaches end users.',
        },
        {
          heading: 'Hybrid Retrieval Design',
          body: 'Combining dense semantic embeddings with BM25 lexical matching increases recall on exact SKU codes, legal clauses, and Indonesian regulatory identifiers while lowering average lookup latency by 68%.',
        },
        {
          heading: 'Verification Gate',
          body: 'Every generated statement is cross-checked against retrieved chunk spans. Responses falling below strict grounding confidence thresholds automatically defer to human analysts with relevant source excerpts attached.',
        },
      ],
      actionLabel: 'Schedule Architecture Briefing',
      actionRoute: 'contact',
    },
  },
  {
    id: 'validating-real-estate-crisp-dm',
    topic: 'MLOps',
    date: 'Dec 11, 2026',
    metaTag: 'MLOps',
    title: 'Validating Real Estate Pricing Models with CRISP-DM',
    summary:
      'Lessons learned from cleaning and modeling 11,338 Jabodetabek property listings.',
    modal: {
      badge: 'Dec 11, 2026 • MLOps',
      title: 'Validating Real Estate Pricing Models with CRISP-DM',
      subtitle: 'Field Notes from Greater Jakarta Valuation Modeling',
      sections: [
        {
          heading: 'Data Hygiene First',
          body: 'Outlier normalization across building-to-land ratios and duplicate broker postings accounted for the largest gain in downstream model generalization before hyperparameter tuning even began.',
        },
        {
          heading: 'Cross-Validation Discipline',
          body: 'Stratified regional folds across five Jabodetabek municipalities prevented spatial leakage and delivered reliable 93.3% validation performance across production batches.',
        },
      ],
      actionLabel: 'View ML & Analytics Practice',
      actionRoute: 'ml-analytics',
    },
  },
  {
    id: 'red-teaming-enterprise-llm',
    topic: 'Governance',
    date: 'Nov 28, 2026',
    metaTag: 'Security',
    title: 'Red-Teaming Enterprise LLM Endpoints Before Launch',
    summary:
      'Practical penetration testing checklists for prompt injection and API rate abuse.',
    modal: {
      badge: 'Nov 28, 2026 • Governance & Security',
      title: 'Red-Teaming Enterprise LLM Endpoints Before Launch',
      subtitle: 'Security-First AI Readiness Checklist',
      sections: [
        {
          heading: 'Prompt Injection Resilience',
          body: 'Test untrusted document uploads, indirect instructions embedded inside PDFs, and multi-turn escalation attempts against strict system boundary policies and isolated tool permissions.',
        },
        {
          heading: 'API Rate & Privacy Controls',
          body: 'Apply authenticated gateway throttling, PII redaction during ingestion, and immutable audit logs prior to production traffic cutover.',
        },
      ],
      actionLabel: 'Contact Engineering Team',
      actionRoute: 'contact',
    },
  },
  {
    id: 'global-ai-research-fellowships',
    topic: 'Governance',
    date: 'Nov 14, 2026',
    metaTag: 'Talent',
    title: 'Global AI Research Fellowships with Monash & Warwick',
    summary:
      'Accelerating cross-border applied AI publications for Southeast Asian engineers.',
    modal: {
      badge: 'Nov 14, 2026 • Research & Talent',
      title: 'Global AI Research Fellowships with Monash & Warwick',
      subtitle: 'Academic Co-Innovation Across Southeast Asia',
      sections: [
        {
          heading: 'Bridging Research & Delivery',
          body: 'Through structured 900-hour project-based fellowships, VINIX7 connects university cohorts with live industrial datasets under senior engineering mentorship.',
        },
        {
          heading: 'Open Ethical Standards',
          body: 'All joint research initiatives adhere to verifiable data provenance, reproducible evaluation benchmarks, and human-centered AI oversight.',
        },
      ],
      actionLabel: 'Explore Vision & Mission',
      actionRoute: 'vision-mission',
    },
  },
];

export const GOVERNANCE_MODAL: ModalContent = {
  badge: 'Ethical AI Charter',
  title: 'AI Governance Standards',
  subtitle: 'PT. VINIX SEVEN AURUM (VINIX7)',
  sections: [
    {
      heading: 'Verifiable Data Provenance',
      body: 'Full lineage tracking for training datasets, ingestion connectors, and chunked enterprise documents ensures every output can be audited back to authorized source material.',
    },
    {
      heading: 'Zero Unvalidated Hallucinations',
      body: 'Citation-grounded RAG pipelines pair semantic vector recall with confidence thresholds and human-in-the-loop review for sensitive institutional decisions.',
    },
    {
      heading: 'Enterprise Privacy Isolation',
      body: 'Client records are isolated within dedicated environments with role-based access control, PII redaction, and encrypted API gateways.',
    },
  ],
  actionLabel: 'Request Governance Brief',
  actionRoute: 'contact',
};

export const PRIVACY_MODAL: ModalContent = {
  badge: 'Policy Notice',
  title: 'Privacy Policy',
  subtitle: 'PT. VINIX SEVEN AURUM (VINIX7) — Effective 2026',
  sections: [
    {
      heading: 'Information Collected',
      body: 'When you submit an architecture consultation inquiry, we process only the contact name, work email, organization, focus area, and project scope details you voluntarily provide.',
    },
    {
      heading: 'Purpose & Protection',
      body: 'Submitted inquiries are used strictly for technical discovery communications with the VINIX7 engineering team in Jakarta and Yogyakarta. We do not sell or share enterprise inquiry records with third-party advertisers.',
    },
    {
      heading: 'Contact for Data Requests',
      body: 'For privacy questions or data deletion requests, reach our team directly at vinix7.idn@gmail.com or +62 877-5977-9655.',
    },
  ],
};
