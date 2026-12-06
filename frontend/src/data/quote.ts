export interface QuoteOption {
  id: string;
  label: string;
  detail?: string;
}

export const quoteServices: QuoteOption[] = [
  { id: "assignment", label: "Assignment Writing" },
  { id: "coding", label: "Coding Project" },
  { id: "fyp", label: "Final Year Project" },
  { id: "thesis", label: "Research & Thesis" },
  { id: "report", label: "Report Writing" },
  { id: "editing", label: "Editing & Proofreading" },
];

export const academicLevels: QuoteOption[] = [
  { id: "diploma", label: "Diploma / College" },
  { id: "undergrad", label: "Undergraduate (BSc / BA / BBA)" },
  { id: "postgrad", label: "Postgraduate (MSc / MBA / Master's)" },
];

export const deadlineOptions: QuoteOption[] = [
  { id: "urgent", label: "24 – 48 Hours", detail: "Priority express turnaround" },
  { id: "standard", label: "3 – 5 Days", detail: "Most popular timeline" },
  { id: "comfortable", label: "1 – 2 Weeks", detail: "Includes milestone draft check" },
  { id: "extended", label: "2+ Weeks", detail: "Ideal for capstones & dissertations" },
];

export const referencingStyles: string[] = ["APA 7th", "Harvard", "MLA", "OSCOLA", "IEEE", "Chicago", "Not Required"];
