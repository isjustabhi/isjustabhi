export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  employment?: string;
  supervisor?: string;
  officialNote?: string;
  summary: string;
  bullets: string[];
  metrics?: { label: string; value: string; attribution: string }[];
  relatedProjects?: string[];
  link?: string;
  linkLabel?: string;
};

export const experience: ExperienceItem[] = [
  {
    id: "lsch",
    role: "Scientific Analyst – AI & Computational Research",
    organization:
      "University of Arizona · Laboratory for Social Connectedness & Health",
    location: "Tucson, AZ",
    start: "Jun 2026",
    end: "Present",
    current: true,
    employment: "Full-time",
    supervisor: "Professor David A. Sbarra",
    summary:
      "Interdisciplinary research integrating artificial intelligence, machine learning, bioinformatics, computational biology, and behavioral science.",
    bullets: [
      "Implement and maintain genome-wide DNA methylation pipelines using Illumina MethylationEPIC v2.0, R, and high-performance computing.",
      "Process 1,204 samples across 766,910 CpG sites through quality control, normalization, imputation, PCA, and ComBat batch correction.",
      "Conduct epigenome-wide association studies and candidate CpG replication for biological and health-related associations.",
      "Apply machine learning–derived epigenetic aging algorithms, including DNAm GrimAge2 and DunedinPACE.",
      "Develop LLM-powered scientific research applications, automated literature review systems, synthetic survey experiments, and scientific data extraction workflows.",
      "Build statistical software and interactive research applications using Python, R Shiny, and Streamlit.",
      "Collaborate with faculty and interdisciplinary researchers on scientific discovery, computational methodology, reproducibility, and interpretation.",
    ],
    metrics: [
      {
        label: "Samples",
        value: "1,204",
        attribution: "Updated resume",
      },
      {
        label: "CpG sites",
        value: "766,910",
        attribution: "Updated resume",
      },
    ],
    relatedProjects: [
      "personaeai",
      "systematic-review-processor",
      "methylation-pipeline",
      "ava",
      "sensitivity-analysis",
      "lsch-variable-explorer",
    ],
    link: "https://relationshipshealth.com/",
    linkLabel: "LSCH lab site",
  },
  {
    id: "housing",
    role: "Data Scientist",
    organization: "University of Arizona · Housing & Residential Life",
    location: "Tucson, AZ",
    start: "Aug 2025",
    end: "May 2026",
    summary:
      "Applied NLP, demand analysis, and dashboards for student well-being, occupancy planning, and housing operations.",
    bullets: [
      "Applied NLP and TF-IDF in Python to analyze unstructured CARE reports and identify themes related to mental health, stress, and student well-being.",
      "Informed standardized CARE reporting categories for the Dean of Students Office and Housing & Residential Life.",
      "Conducted housing demand analysis to support occupancy planning and operational decisions.",
      "Developed 10+ Tableau and Power BI dashboards with automated daily refreshes.",
      "Integrated Microsoft SQL Server and student information systems, reducing manual reporting effort by approximately 60%.",
    ],
    metrics: [
      {
        label: "Dashboards",
        value: "10+",
        attribution: "Updated resume",
      },
      {
        label: "Reporting effort",
        value: "−60%",
        attribution: "Updated resume",
      },
    ],
  },
  {
    id: "campus-health",
    role: "Data Analyst Intern",
    organization: "University of Arizona · Campus Health",
    location: "Tucson, AZ",
    start: "May 2025",
    end: "Aug 2025",
    summary:
      "Statistical analysis and reporting for the 2025 Health & Wellness Survey and campus wellness programs.",
    bullets: [
      "Conducted statistical analysis of the 2025 Health & Wellness Survey to identify undergraduate health and wellness trends.",
      "Analyzed multidimensional survey data covering mental health, physical wellness, nutrition, substance use, and healthcare utilization.",
      "Developed visualizations and dashboards for campus health stakeholders.",
      "Supported evidence-based program evaluation through statistical analysis and reporting.",
    ],
  },
  {
    id: "gra",
    role: "Graduate Research Assistant – Applied AI & Cybersecurity",
    organization: "University of Arizona · MITHRA Lab, College of Information Science",
    location: "Tucson, AZ",
    start: "Aug 2024",
    end: "Aug 2025",
    supervisor: "Dr. Rozhin Yasaei, Director, MITHRA Lab",
    summary:
      "Built an end-to-end RAG system and contributed to LLM-HyPZ hardware vulnerability research.",
    bullets: [
      "Designed an end-to-end RAG system integrating Meta Llama 3 70B, OpenAI API, OpenAI embeddings, LangChain, and FAISS.",
      "Engineered ingestion, preprocessing, chunking, vector indexing, semantic retrieval, and few-shot prompting workflows.",
      "Developed a full-stack document question-answering application with Python, Flask, and React, including real-time LLM streaming.",
      "Contributed to LLM-HyPZ, analyzing 114,836 public CVE records for hardware vulnerability classification.",
      "Supported findings contributing to MITRE's 2025 Most Important Hardware Weaknesses initiative.",
      "Co-authored an IEEE research paper presented at the ICDM 2025 LLM4Sec Workshop.",
    ],
    relatedProjects: ["llm-hypz"],
    link: "https://sites.arizona.edu/yasaei/",
    linkLabel: "MITHRA Lab",
  },
];
