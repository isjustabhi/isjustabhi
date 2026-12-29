export type ProjectStatus =
  | "prototype"
  | "research"
  | "deployed-demo"
  | "hackathon"
  | "internal"
  | "coursework";

export type ProjectTier = "signature" | "featured" | "archive";

export type Project = {
  slug: string;
  title: string;
  positioning: string;
  problem: string;
  contribution: string;
  summary: string;
  year: number;
  status: ProjectStatus;
  collaborative: boolean;
  team?: string[];
  mentors?: string[];
  tech: string[];
  github?: string;
  demo?: string;
  caseStudy?: string;
  language?: string;
  updated?: string;
  stars?: number;
  sourcePublic: boolean;
  disclaimer?: string;
  cover: string;
  categories: Array<"genai" | "healthcare" | "research" | "data" | "product" | "ml">;
  tier: ProjectTier;
  selected?: boolean;
};

export const projects: Project[] = [
  {
    slug: "personaeai",
    title: "PersonaeAI",
    positioning: "LLM-based synthetic population research for survey science.",
    problem:
      "Survey research needs a controlled way to test whether LLM-generated respondents reproduce human response patterns.",
    contribution:
      "Built an AI research platform and matched evaluation of 250 human respondent profiles against synthetic respondents from ANES 2024, covering 3,000 matched responses across 12 held-out questions with Claude Sonnet 4.6.",
    summary:
      "Evaluated fidelity with total variation distance, weighted regression, paired bootstrapping, and Spearman correlation. Findings are exploratory and investigate limitations of synthetic respondents rather than treating them as substitutes for people.",
    year: 2026,
    status: "research",
    collaborative: true,
    tech: ["Python", "Claude Sonnet 4.6", "ANES 2024", "Streamlit", "Bootstrap"],
    sourcePublic: false,
    disclaimer:
      "Exploratory research software. Not a substitute for human participants. Source is not public.",
    cover: "/images/projects/personaeai.jpg",
    categories: ["genai", "research", "data"],
    tier: "signature",
    selected: true,
  },
  {
    slug: "systematic-review-processor",
    title: "Systematic Review Processor",
    positioning: "LLM-powered literature coding and extraction for LSCH.",
    problem:
      "Scientific reviews need structured extraction from many PDFs without sending the whole corpus through an ad-hoc chat window.",
    contribution:
      "Developed an end-to-end application with the Anthropic API, Claude models, configurable research prompts, and framework-guided document analysis. Designed to support up to 400 research PDFs per run.",
    summary:
      "Automated JSON and CSV exports, processing logs, and a web interface for nontechnical researchers. Supports reproducible literature review workflows.",
    year: 2026,
    status: "internal",
    collaborative: false,
    tech: ["Python", "Anthropic API", "Claude", "PDF processing"],
    github: "https://github.com/isjustabhi/systematic-review-processor",
    language: "Python",
    sourcePublic: true,
    cover: "/images/projects/systematic-review.svg",
    categories: ["research", "genai", "data"],
    tier: "signature",
    selected: true,
  },
  {
    slug: "llm-hypz",
    title: "LLM-HyPZ",
    positioning: "AI-assisted hardware vulnerability research over public CVEs.",
    problem:
      "Hardware weaknesses persist across product lifecycles, while hardware CWE lists have historically relied more on expert surveys than large-scale CVE evidence.",
    contribution:
      "Contributed retrieval workflows using Llama 3 70B, OpenAI embeddings, semantic search, and FAISS, and supported analysis of 114,836 public CVE records.",
    summary:
      "Research findings were relevant to MITRE's 2025 Most Important Hardware Weaknesses initiative. Published at IEEE ICDMW 2025.",
    year: 2025,
    status: "research",
    collaborative: true,
    tech: ["Llama 3 70B", "OpenAI embeddings", "FAISS", "Python", "CVE / NVD"],
    demo: "https://arxiv.org/abs/2509.00647",
    caseStudy: "/work/llm-hypz",
    sourcePublic: false,
    cover: "/images/projects/llm-hypz.jpg",
    categories: ["research", "genai"],
    tier: "signature",
    selected: true,
  },
  {
    slug: "methylation-pipeline",
    title: "DNA Methylation & Biological Aging Pipeline",
    positioning: "Computational epigenetics for genome-wide methylation and aging biomarkers.",
    problem:
      "Behavioral and health studies need a maintained methylation path for QC, normalization, EWAS, and ML-derived aging clocks.",
    contribution:
      "Maintained multi-stage pipelines on Illumina MethylationEPIC v2.0 data using R and university HPC, working with 1,204 samples and approximately 767,000 CpG sites.",
    summary:
      "Includes sample and probe QC, normalization, imputation, batch merging, ComBat correction, EWAS, and biomarkers including DNAm GrimAge2 and DunedinPACE.",
    year: 2026,
    status: "internal",
    collaborative: true,
    tech: ["R", "HPC", "MethylationEPIC v2.0", "ComBat", "GrimAge2", "DunedinPACE"],
    sourcePublic: false,
    cover: "/images/projects/methylation.svg",
    categories: ["research", "data", "healthcare"],
    tier: "featured",
    selected: true,
  },
  {
    slug: "ava",
    title: "Associational Variable Analysis",
    positioning: "R Shiny software for nonexperimental cross-sectional research.",
    problem:
      "Associational analyses need a repeatable path from correlation screening to incremental validity and bootstrapped indirect effects.",
    contribution:
      "Developed an interactive R Shiny application with correlation screening, multivariable regression, incremental validity, semi-partial R², VIF, and bootstrapped indirect associations.",
    summary:
      "Emphasizes covariate adjustment, statistical pattern classification, and downloadable reports with non-causal interpretation.",
    year: 2026,
    status: "deployed-demo",
    collaborative: false,
    tech: ["R", "Shiny", "regression", "bootstrap"],
    demo: "https://abhiramn.shinyapps.io/associational-variable-analysis/",
    language: "R",
    sourcePublic: false,
    cover: "/images/projects/ava.jpg",
    categories: ["research", "data"],
    tier: "featured",
    selected: true,
  },
  {
    slug: "sensitivity-analysis",
    title: "Statistical Sensitivity & Power Analysis",
    positioning: "Simulation-based power analysis for multilevel and twin-pair models.",
    problem:
      "Hierarchical and twin studies need power curves that match mixed-model assumptions.",
    contribution:
      "Developed an R Shiny application implementing phenotypic multilevel models and hybrid between/within models with lme4, simr, and statistical simulation.",
    summary:
      "Interactive interfaces, sensitivity curves, and reproducible outputs for research design decisions.",
    year: 2026,
    status: "internal",
    collaborative: false,
    tech: ["R", "Shiny", "simr", "lme4"],
    language: "R",
    sourcePublic: false,
    cover: "/images/projects/sensitivity.svg",
    categories: ["research", "data", "ml"],
    tier: "featured",
    selected: true,
  },
  {
    slug: "lsch-variable-explorer",
    title: "LSCH Variable Explorer",
    positioning: "Semantic search across laboratory research variables and codebooks.",
    problem:
      "Research metadata is hard to navigate when variables live across catalogs, survey sections, and domains.",
    contribution:
      "Built a discovery platform covering 977 research variables across four catalogs, 25 survey sections, and 125 domains.",
    summary:
      "Supports variable-name search, keyword retrieval, semantic search, and combined search for scientific codebooks.",
    year: 2026,
    status: "deployed-demo",
    collaborative: true,
    tech: ["semantic search", "research metadata", "web application"],
    demo: "https://lsch-variable-explorer.onrender.com/",
    sourcePublic: false,
    cover: "/images/projects/systematic-review.svg",
    categories: ["research", "data", "product"],
    tier: "featured",
    selected: true,
  },
  {
    slug: "rural-health-kiosk",
    title: "Rural Health Kiosk",
    positioning: "Multimodal healthcare AI prototype for rural and underserved communities.",
    problem:
      "Accessible health information and triage support are thinner in rural and underserved settings.",
    contribution:
      "Co-developed an award-winning graduate capstone integrating RAG, fine-tuned MedGemma, Claude Opus 4.6, voice, text, and real-time avatar interaction.",
    summary:
      "University of Arizona Co-Lab Award for Applied Research & Industry Impact. Collaborative academic prototype, not a clinical product.",
    year: 2026,
    status: "prototype",
    collaborative: true,
    tech: ["RAG", "MedGemma", "Claude Opus 4.6", "Voice", "Avatar"],
    sourcePublic: false,
    disclaimer:
      "Prototype / nonclinical. Not FDA-cleared and not a substitute for professional medical care.",
    cover: "/images/projects/pdf-qa.jpg",
    categories: ["genai", "healthcare"],
    tier: "featured",
    selected: true,
  },
];

export const selectedProjects = projects.filter((project) => project.selected);
export const featuredProjects = projects.filter(
  (project) => project.tier === "featured" || project.tier === "signature",
);
export const signatureProjects = projects.filter(
  (project) => project.tier === "signature",
);
export const archiveProjects = projects.filter(
  (project) => project.tier === "archive",
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
