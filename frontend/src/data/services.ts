import { BookOpen, Code, FileText, GraduationCap, PenTool, Search, type LucideIcon } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  features: string[];
}

export const services: Service[] = [
  {
    icon: FileText,
    title: "Assignment Writing",
    subtitle: "Essays, Case Studies, Coursework & Research Papers",
    features: ["APA/MLA Format", "Plagiarism-Free", "Expert Writers"],
  },
  {
    icon: GraduationCap,
    title: "Final Year Projects",
    subtitle: "BSc, BIT, BBA, MBA & Engineering Projects",
    features: ["Complete Documentation", "Code Implementation", "Presentation Support"],
  },
  {
    icon: Search,
    title: "Research & Thesis",
    subtitle: "Proposal to full draft with methodology",
    features: ["Literature Review", "Data Analysis", "Citation Formatting"],
  },
  {
    icon: Code,
    title: "Coding Projects",
    subtitle: "Python, Java, C++, Web Dev & Mobile Apps",
    features: ["Clean Code", "Documentation", "Testing Included"],
  },
  {
    icon: BookOpen,
    title: "Report Writing",
    subtitle: "Professional academic & field reports",
    features: ["Professional Format", "Data Visualization", "Executive Summary"],
  },
  {
    icon: PenTool,
    title: "Editing & Proofreading",
    subtitle: "Grammar, structure & clarity improvement",
    features: ["Grammar Check", "Structure Review", "Clarity Enhancement"],
  },
];
