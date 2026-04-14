export interface CountryStat {
  value: string;
  label: string;
}

export interface Country {
  id: string;
  flagUrl: string;
  title: string;
  description: string;
  programs: string[];
  stats: CountryStat[];
}

export const countries: Country[] = [
  {
    id: "au",
    flagUrl: "https://flagcdn.com/w80/au.png",
    title: "Australia",
    description:
      "Our top market — we specialize in Australian university standards, grading rubrics, and Harvard/APA referencing styles. From the Group of Eight to regional universities, we deliver A-grade work.",
    programs: [
      "Nursing & Healthcare",
      "Information Technology",
      "Business Management",
      "Engineering & Mining",
      "Accounting & Finance",
      "Hospitality & Tourism",
    ],
    stats: [
      { value: "15+", label: "AU Students" },
      { value: "Group of 8", label: "Universities" },
      { value: "Harvard/APA", label: "Referencing" },
    ],
  },
  {
    id: "np",
    flagUrl: "https://flagcdn.com/w80/np.png",
    title: "Nepal",
    description:
      "As our home base, we understand TU, PU, and KU curricula inside out. We handle everything from BBA coursework to BSc CSIT final year projects with precision.",
    programs: [
      "BBA, BIM & BBS Programs",
      "BSc CSIT & BIT Projects",
      "MBA & MBS Assignments",
      "TU, PU & KU Courses",
      "Final Year Projects",
      "Lab Reports & Viva Prep",
    ],
    stats: [
      { value: "25+", label: "NP Students" },
      { value: "TU/PU/KU", label: "Universities" },
      { value: "All Formats", label: "Supported" },
    ],
  },
  {
    id: "gb",
    flagUrl: "https://flagcdn.com/w80/gb.png",
    title: "United Kingdom",
    description:
      "We follow UK academic conventions — OSCOLA, Harvard UK, and NHS standards. Our writers are experienced with Russell Group university expectations.",
    programs: [
      "Law & Criminology",
      "Psychology",
      "Healthcare & NHS Studies",
      "Computer Science",
      "MBA Programs",
      "Education & Teaching",
    ],
    stats: [
      { value: "12+", label: "UK Students" },
      { value: "Russell Group", label: "Standard" },
      { value: "OSCOLA/Harvard", label: "Referencing" },
    ],
  },
  {
    id: "us",
    flagUrl: "https://flagcdn.com/w80/us.png",
    title: "United States",
    description:
      "From Ivy League to community colleges, we master APA 7th edition, Chicago style, and MLA formats. Every paper meets rigorous US academic integrity standards.",
    programs: [
      "Data Science & AI",
      "Cybersecurity",
      "Marketing & Communications",
      "Education & Teaching",
      "Public Health",
      "Business Administration",
    ],
    stats: [
      { value: "10+", label: "US Students" },
      { value: "Ivy to CC", label: "Range" },
      { value: "APA/MLA", label: "Referencing" },
    ],
  },
  {
    id: "eu",
    flagUrl: "https://flagcdn.com/w80/eu.png",
    title: "Europe",
    description:
      "We support students across Germany, France, Netherlands, and more — adapting to Bologna Process standards and diverse European academic expectations.",
    programs: [
      "Hospitality & Tourism",
      "Environmental Science",
      "Architecture & Design",
      "Economics & Policy",
      "Media & Film Studies",
      "International Relations",
    ],
    stats: [
      { value: "5+", label: "EU Students" },
      { value: "Bologna", label: "Process" },
      { value: "Multi-Lingual", label: "Support" },
    ],
  },
  {
    id: "ae",
    flagUrl: "https://flagcdn.com/w80/ae.png",
    title: "Middle East & Asia",
    description:
      "We cater to students in UAE, Saudi Arabia, Singapore, Malaysia, and beyond — covering globally ranked universities and region-specific program requirements.",
    programs: [
      "Banking & Finance",
      "Supply Chain & Logistics",
      "Petroleum Engineering",
      "Tourism Management",
      "Pharmacy & Biotech",
      "Civil Engineering",
    ],
    stats: [
      { value: "3+", label: "Students" },
      { value: "QS-Ranked", label: "Universities" },
      { value: "24/7", label: "Availability" },
    ],
  },
];
