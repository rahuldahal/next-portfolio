// Company facts come from yukta.app/facts, /journey and /changelog, and from the product sites.
// Checked in December 2026. Update them here and every page follows.

export interface Product {
  name: string;
  field: string;
  kind: string;
  href: string;
  site: string;
  features: string;
  summary: string;
  detail: string;
  /** What the product carries from start to finish. */
  flow: string[];
  status: string;
}

export interface Milestone {
  year: string;
  company?: string[];
  me?: { when?: string; text: string }[];
}

export const yukta = {
  name: "Yukta Applications",
  href: "https://yukta.app",
  facts: "https://yukta.app/facts",
  journey: "https://yukta.app/journey",
  services: "https://yukta.app/services",
  traineeship: "https://yukta.app/traineeship",
  me: "https://yukta.app/team/rahul-dahal",
};

export const products: Product[] = [
  {
    name: "YEDU",
    field: "Education",
    kind: "Education management system",
    href: "https://www.yedu.app",
    site: "yedu.app",
    features: "https://yukta.app/yedu/features",
    summary: "One system for a school or college to keep student records, attendance, exams, and fees. Five institutions use it.",
    detail:
      "YEDU replaces the registers and spreadsheets in a school office. Staff enrol students, take attendance, mark exams, and collect fees in one place. Parents can follow attendance, grades, and fee status themselves.",
    flow: ["Enrolment", "Attendance", "Exams", "Fees", "Reports"],
    status: "Live, with five institutions using it",
  },
  {
    name: "YAFE",
    field: "Hospitality",
    kind: "Café and restaurant management system",
    href: "https://yafe.app",
    site: "yafe.app",
    features: "https://yukta.app/yafe/features",
    summary: "Carries an order from the table to the kitchen, the bill, and the day’s accounts. Now in its launch phase.",
    detail:
      "YAFE keeps the till, the kitchen screen, stock, and the accounts together, so an order is entered once. It’s designed to keep working on a poor connection, and it prepares the VAT reports that businesses in Nepal have to file.",
    flow: ["Order", "Kitchen", "Bill", "Payment", "Reports"],
    status: "In its launch phase",
  },
];

export const milestones: Milestone[] = [
  {
    year: "2023",
    company: ["Yukta starts, out of frustration with the outdated and unreliable software that schools were using."],
  },
  {
    year: "2024",
    company: ["Months go into talking with school administrators, teachers, and parents, and mapping how they work."],
    me: [{ when: "April", text: "I join as a Senior Software Engineer." }],
  },
  {
    year: "2025",
    company: ["Yukta registers as a private limited company, and work on YEDU begins in earnest."],
    me: [{ when: "February", text: "I become Principal Software Engineer." }],
  },
  {
    year: "2026",
    company: [
      "YEDU launches, and five institutions come on board.",
      "YAFE enters its launch phase. Its first customer signed up before the public launch.",
    ],
  },
  { year: "Now", me: [{ text: "I’m co-founder and CTO." }] },
];
