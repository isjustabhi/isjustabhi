export const skillGroups = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    items: [
      {
        name: "Generative AI & LLMs",
        evidence: "PersonaeAI, systematic review processor, LSCH research applications",
      },
      {
        name: "RAG & semantic search",
        evidence: "GRA RAG system with Llama 3 70B, LangChain, and FAISS; LSCH Variable Explorer",
      },
      {
        name: "Prompting, embeddings, synthetic data",
        evidence: "LLM-HyPZ retrieval; PersonaeAI synthetic survey experiments",
      },
      {
        name: "Multimodal AI",
        evidence: "Rural Health Kiosk: voice, text, and avatar interaction",
      },
    ],
  },
  {
    id: "models",
    title: "AI Models & Frameworks",
    items: [
      {
        name: "OpenAI API, Anthropic API, Claude",
        evidence: "PersonaeAI, systematic review processor, GRA retrieval workflows",
      },
      {
        name: "Llama 3 70B, MedGemma, LangChain, FAISS",
        evidence: "GRA RAG system; Rural Health Kiosk; LLM-HyPZ",
      },
    ],
  },
  {
    id: "bio",
    title: "Bioinformatics",
    items: [
      {
        name: "DNA methylation & EWAS",
        evidence: "LSCH MethylationEPIC v2.0 pipelines; 1,204 samples; 766,910 CpG sites",
      },
      {
        name: "Biological aging",
        evidence: "DNAm GrimAge2 and DunedinPACE in the current LSCH role",
      },
      {
        name: "ComBat, PCA, HPC",
        evidence: "Batch correction and high-dimensional analysis on university HPC",
      },
    ],
  },
  {
    id: "stats",
    title: "Statistical Methods",
    items: [
      {
        name: "Regression, PCA, multilevel models",
        evidence: "AVA, sensitivity analysis, methylation pipelines",
      },
      {
        name: "Bootstrap, power analysis, survey analytics",
        evidence: "PersonaeAI fidelity tests; twin-pair power Shiny app; Campus Health surveys",
      },
    ],
  },
  {
    id: "software",
    title: "Software & Analytics",
    items: [
      {
        name: "Python, R, SQL, JavaScript",
        evidence: "Research software, Shiny apps, Housing ETL, full-stack RAG demo",
      },
      {
        name: "Flask, React, R Shiny, Streamlit",
        evidence: "Document QA app; AVA; PersonaeAI dashboards",
      },
      {
        name: "Tableau, Power BI, SQL Server, ETL",
        evidence: "10+ Housing dashboards; Campus Health reporting",
      },
    ],
  },
] as const;
