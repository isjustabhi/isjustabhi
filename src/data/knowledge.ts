export type KnowledgeEntry = {
  id: string;
  questions: string[];
  keywords: string[];
  answer: string;
};

export const knowledgeBase: KnowledgeEntry[] = [
  {
    id: "who",
    questions: ["Who is Abhiram?", "Tell me about Abhi"],
    keywords: ["who", "about", "introduce", "abhi", "abhiram", "bio"],
    answer:
      "Abhiram Varma Nandimandalam (Abhi) is an applied AI engineer, data scientist, and computational researcher. He is a Scientific Analyst – AI & Computational Research at the Laboratory for Social Connectedness & Health, University of Arizona, under Professor David A. Sbarra. Lab site: https://relationshipshealth.com/",
  },
  {
    id: "role",
    questions: ["What is his current role?"],
    keywords: ["role", "job", "title", "scientific analyst", "lsch", "current", "bioinformatics"],
    answer:
      "Current title on the updated resume: Scientific Analyst – AI & Computational Research, University of Arizona, Laboratory for Social Connectedness & Health, June 2026–Present, Full-time. The lab site is https://relationshipshealth.com/. Work includes DNA methylation pipelines, EWAS, aging biomarkers, LLM research applications, and statistical software.",
  },
  {
    id: "education",
    questions: ["What did he study?"],
    keywords: ["education", "degree", "masters", "gpa", "certificate", "nlp", "arizona", "btech"],
    answer:
      "M.S. in Data Science, University of Arizona, GPA 4.0/4.0, plus a Graduate Certificate in Natural Language Processing, GPA 4.0/4.0. B.Tech in Computer Science & Data Science, Madanapalle Institute of Technology & Science, graduated 2023, Grade A+.",
  },
  {
    id: "research",
    questions: ["What research has he published?"],
    keywords: ["research", "paper", "publication", "arxiv", "ieee", "hypz", "psyarxiv", "skin"],
    answer:
      "Three works: LLM-HyPZ at IEEE ICDMW 2025; Multi-Class Skin Disease Classification (2024); and the PsyArXiv preprint Altering Social Connections to Improve Health? (August 2026, doi 10.31234/osf.io/cnd26_v1). Scholar snapshot lists 16 citations and h-index 2.",
  },
  {
    id: "personaeai",
    questions: ["What is PersonaeAI?"],
    keywords: ["personae", "personaeai", "synthetic", "anes", "survey"],
    answer:
      "PersonaeAI is LLM-based synthetic population research. The updated resume describes 250 human respondent profiles, 3,000 matched responses across 12 held-out questions, ANES 2024 data, and Claude Sonnet 4.6. Findings are exploratory and do not treat synthetic respondents as substitutes for people.",
  },
  {
    id: "projects",
    questions: ["What are his strongest projects?"],
    keywords: ["project", "portfolio", "work", "ava", "methylation", "kiosk"],
    answer:
      "Selected work includes PersonaeAI, the Systematic Review Processor, LLM-HyPZ, the DNA methylation and aging pipeline, AVA, sensitivity/power analysis, LSCH Variable Explorer, and the Rural Health Kiosk capstone. LLM-HyPZ came from a Graduate Research Assistant role in MITHRA Lab under Dr. Rozhin Yasaei. Lab site: https://sites.arizona.edu/yasaei/",
  },
  {
    id: "mission",
    questions: ["What is he working toward?"],
    keywords: ["lifespan", "healthspan", "aging", "mission", "longevity", "hiking", "badminton"],
    answer:
      "Abhi is working toward applied AI that can improve human healthspan, grounded in bioinformatics, aging biomarkers, and research software. Off work he plays badminton and hikes.",
  },
  {
    id: "contact",
    questions: ["How can I contact him?"],
    keywords: ["contact", "email", "linkedin", "hire", "github", "resume"],
    answer:
      "Email: abhivn.connect@gmail.com. Book time: calendly.com/isjustabhi. LinkedIn: linkedin.com/in/isjustabhi. GitHub: github.com/isjustabhi. GitHub Pages: isjustabhi.github.io. Site: isjustabhi.com.",
  },
];

export function answerFromKnowledge(query: string): string {
  const normalized = query.toLowerCase().trim();
  if (!normalized) {
    return "Ask about Abhi’s role, publications, projects, or how to get in touch.";
  }

  const scored = knowledgeBase
    .map((entry) => {
      const hit = entry.keywords.reduce(
        (count, keyword) =>
          normalized.includes(keyword) ? count + keyword.length : count,
        0,
      );
      return { entry, hit };
    })
    .sort((a, b) => b.hit - a.hit);

  if (scored[0]?.hit > 0) return scored[0].entry.answer;
  return "I only answer from Abhi’s updated public record. Try asking about LSCH, PersonaeAI, LLM-HyPZ, badminton, hiking, or contact details.";
}
