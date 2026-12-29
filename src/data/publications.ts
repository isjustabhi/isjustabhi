export type Publication = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: "conference" | "workshop" | "preprint" | "mapping";
  pages?: string;
  doi?: string;
  arxiv?: string;
  pdf?: string;
  scholar?: string;
  abstract: string;
  contribution?: string;
  citation: string;
  featured?: boolean;
};

export const publications: Publication[] = [
  {
    id: "llm-hypz",
    title:
      "LLM-HyPZ: Hardware Vulnerability Discovery Using an LLM-Assisted Hybrid Platform for Zero-Shot Knowledge Extraction and Refinement",
    authors: [
      "Yu-Zheng Lin",
      "Sujan Ghimire",
      "Abhiram Nandimandalam",
      "et al.",
    ],
    venue:
      "2025 IEEE International Conference on Data Mining Workshops (ICDMW)",
    year: 2025,
    type: "workshop",
    pages: "1268–1273",
    doi: "10.1109/ICDMW69685.2025.00150",
    arxiv: "https://arxiv.org/abs/2509.00647",
    pdf: "https://arxiv.org/pdf/2509.00647",
    scholar:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=nhEzRmAAAAAJ&citation_for_view=nhEzRmAAAAAJ:d1gkVwhDpl0C",
    abstract:
      "Generative AI, cybersecurity, hardware vulnerability discovery, and NLP. LLM-assisted extraction and refinement over public CVE records.",
    contribution:
      "Co-author. Contributed to LLM-assisted hardware vulnerability discovery and classification over 114,836 public CVE records.",
    citation:
      "Y.-Z. Lin et al., “LLM-HyPZ: Hardware Vulnerability Discovery Using an LLM-Assisted Hybrid Platform for Zero-Shot Knowledge Extraction and Refinement,” in 2025 IEEE International Conference on Data Mining Workshops (ICDMW), 2025, pp. 1268–1273.",
    featured: true,
  },
  {
    id: "skin-disease",
    title:
      "Multi-Class Skin Disease Classification: A Study of Transfer Learning Strategies for Deep Learning Models",
    authors: ["Paparao Mekala", "et al.", "N. Abhiram Varma"],
    venue: "International conference publication, 2024",
    year: 2024,
    type: "conference",
    doi: "10.1109/IConSCEPT61884.2024.10627847",
    scholar:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=nhEzRmAAAAAJ&citation_for_view=nhEzRmAAAAAJ:u5HHmVD_uO8C",
    abstract:
      "Deep learning, transfer learning, medical image classification, and computer vision.",
    contribution: "Co-author, listed as N. Abhiram Varma.",
    citation:
      "P. Mekala et al., “Multi-Class Skin Disease Classification: A Study of Transfer Learning Strategies for Deep Learning Models,” 2024.",
  },
  {
    id: "social-mapping",
    title:
      "Altering Social Connections to Improve Health? A Preregistered Systematic Mapping of Experimental Evidence",
    authors: ["David A. Sbarra", "et al."],
    venue: "PsyArXiv preprint, August 2026",
    year: 2026,
    type: "preprint",
    doi: "10.31234/osf.io/cnd26_v1",
    pdf: "https://doi.org/10.31234/osf.io/cnd26_v1",
    abstract:
      "Preregistered systematic mapping that identified over 68,000 records and included 304 experimental studies involving more than 71,000 participants.",
    contribution: "Co-author on the preregistered systematic mapping study.",
    citation:
      "D. A. Sbarra et al., “Altering Social Connections to Improve Health? A Preregistered Systematic Mapping of Experimental Evidence,” PsyArXiv, 2026, doi: 10.31234/osf.io/cnd26_v1.",
  },
];
