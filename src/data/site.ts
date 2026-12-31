export const profile = {
  name: "Weihao Lin",
  role: "PhD candidate, School of Psychology",
  affiliation: "South China Normal University",
  affiliationUrl: "https://www.scnu.edu.cn/",
  location: "Guangzhou, China",
  email: "yoka241678@gmail.com",
  scholar: "https://scholar.google.com/citations?user=6OQ85PgAAAAJ&hl=en",
  github: "https://github.com/weihaolin-psych",
  cv: "Weihao_Lin_CV.pdf",
  wang: "https://psy.scnu.edu.cn/a/20210522/19.html",
  kemp: "https://charleskemp.com/",
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#publications", label: "Publications" },
] as const;

export const education = [
  {
    years: "2023 – present",
    degree: "PhD in Psychology",
    detail:
      "School of Psychology, South China Normal University. Supervised by Professor Ruiming Wang.",
  },
  {
    years: "2025 – 2026",
    degree: "Visiting PhD Researcher",
    detail:
      "Complex Human Data Hub, Melbourne School of Psychological Sciences, University of Melbourne. Funded by the China Scholarship Council. Supervised by Professor Charles Kemp.",
  },
  {
    years: "2021 – 2023",
    degree: "Combined Master's–PhD Track in Psychology",
    detail:
      "School of Psychology, South China Normal University. Admitted on the combined master's–PhD track and transferred into the doctoral program.",
  },
  {
    years: "2017 – 2021",
    degree: "BSc in Psychology",
    detail: "School of Psychology, South China Normal University.",
  },
] as const;

export type PaperKind = "journal" | "preprint";

export type Paper = {
  id: string;
  year: number;
  title: string;
  authors: string[];
  venue: string;
  citation: string;
  href?: string;
  hrefLabel?: string;
  materials?: readonly { label: string; href: string }[];
  kind: PaperKind;
  note?: string;
  firstAuthor: boolean;
};

export const papers: Paper[] = [
  {
    id: "osf-nn",
    year: 2026,
    title: "A neural network model of retrieval difficulty in Chinese handwriting",
    authors: ["Weihao Lin", "Yongqi Su", "Yueran Yang", "Ruiming Wang", "Charles Kemp"],
    venue: "Journal of Memory and Language",
    citation: "Accepted.",
    href: "https://www.psyarxiv.org/preprint/z6m2k/v2",
    hrefLabel: "Preprint",
    materials: [
      { label: "Code", href: "https://github.com/weihaolin-psych/OrthoNet" },
      { label: "Data", href: "https://doi.org/10.5281/zenodo.23524011" },
    ],
    kind: "journal",
    firstAuthor: true,
  },
  {
    id: "jps-2026",
    year: 2026,
    title: "Tip-of-the-pen effect in Chinese written production",
    authors: ["Weihao Lin", "Tingting Yang", "Guorui Zheng", "Ruiming Wang"],
    venue: "Journal of Psychological Science",
    citation: "49(1), 56–67.",
    href: "https://jps.ecnu.edu.cn/EN/10.16719/j.cnki.1671-6981.20260107",
    hrefLabel: "Article",
    kind: "journal",
    note: "心理科学",
    firstAuthor: true,
  },
  {
    id: "mc-2025",
    year: 2025,
    title:
      "Tip-of-the-pen states in Mandarin handwriting: The effect of brief non-target language exposure",
    authors: [
      "Weihao Lin",
      "Tingting Yang",
      "Guorui Zheng",
      "Yueran Yang",
      "Yongqi Su",
      "Ruiming Wang",
    ],
    venue: "Memory & Cognition",
    citation: "53(6), 1803–1819.",
    href: "https://pubmed.ncbi.nlm.nih.gov/39833462/",
    hrefLabel: "Article",
    materials: [{ label: "Data", href: "https://osf.io/4jhq8" }],
    kind: "journal",
    firstAuthor: true,
  },
  {
    id: "qjep-2025",
    year: 2025,
    title:
      "The cross-script cognate effect in spoken and written second language production: A study based on Chinese–English bilinguals",
    authors: [
      "Guorui Zheng",
      "Tingting Yang",
      "Weihao Lin",
      "Yueran Yang",
      "Ruiming Wang",
    ],
    venue: "Quarterly Journal of Experimental Psychology",
    citation: "78(7), 1321–1334.",
    href: "https://journals.sagepub.com/doi/10.1177/17470218241279047",
    hrefLabel: "Article",
    materials: [{ label: "OSF", href: "https://osf.io/5wu2c" }],
    kind: "journal",
    firstAuthor: false,
  },
  {
    id: "bil-2024",
    year: 2024,
    title:
      "Modality-general and modality-specific bilingual control mechanisms in spoken and written productions",
    authors: ["Tingting Yang", "Zhenguang G. Cai", "Weihao Lin", "Ruiming Wang"],
    venue: "Bilingualism: Language and Cognition",
    citation: "27(5), 862–873.",
    href: "https://www.cambridge.org/core/journals/bilingualism-language-and-cognition/article/abs/modalitygeneral-and-modalityspecific-bilingual-control-mechanisms-in-spoken-and-written-productions/907C64AFA5C0C690C4601012D051B340",
    hrefLabel: "Article",
    materials: [{ label: "OSF", href: "https://osf.io/yhs4m" }],
    kind: "journal",
    firstAuthor: false,
  },
  {
    id: "bs-2023",
    year: 2023,
    title:
      "The effects of cognitive control on the subcomponents of language control in spoken and written productions",
    authors: ["Tingting Yang", "Weihao Lin", "Guorui Zheng", "Ruiming Wang"],
    venue: "Behavioral Sciences",
    citation: "13(10), 809.",
    href: "https://www.mdpi.com/2076-328X/13/10/809",
    hrefLabel: "Article",
    kind: "journal",
    note: "Open access",
    firstAuthor: false,
  },
  {
    id: "qjep-2021",
    year: 2021,
    title:
      "On the tip of the pen: Effects of character-level lexical variables and handwriter-level individual differences on orthographic retrieval difficulties in Chinese handwriting",
    authors: [
      "Shuting Huang",
      "Weihao Lin",
      "Mengheng Xu",
      "Ruiming Wang",
      "Zhenguang G. Cai",
    ],
    venue: "Quarterly Journal of Experimental Psychology",
    citation: "74(9), 1497–1511.",
    href: "https://journals.sagepub.com/doi/10.1177/17470218211004385",
    hrefLabel: "Article",
    materials: [{ label: "Data", href: "https://osf.io/zfg5v" }],
    kind: "journal",
    firstAuthor: false,
  },
];
