export interface StudentReview {
  id: string;
  student: string;
  program: string;
  region: string;
  rating: number;
  quote: string;
  service: string;
  /** Flag marking sample copy to be replaced with verified student reviews. */
  isPlaceholder: true;
}

export const PLACEHOLDER_REVIEWS_NOTE =
  "Sample testimonials shown below for layout preview — replace with verified student reviews before publishing.";

export const studentReviews: StudentReview[] = [
  {
    id: "rev-au-1",
    student: "Aarav S. (Sample)",
    program: "Bachelor of Nursing",
    region: "Sydney, Australia",
    rating: 5,
    quote:
      "My clinical case study needed strict APA 7th formatting and peer-reviewed sources from the last five years. Everything arrived a day early and matched the rubric.",
    service: "Assignment Writing",
    isPlaceholder: true,
  },
  {
    id: "rev-np-1",
    student: "Priya K. (Sample)",
    program: "BSc CSIT Final Year",
    region: "Kathmandu, Nepal",
    rating: 5,
    quote:
      "They helped structure my final year documentation, clean up my Python backend, and prep slides for the viva defense. Super responsive on WhatsApp.",
    service: "Final Year Projects",
    isPlaceholder: true,
  },
  {
    id: "rev-uk-1",
    student: "Liam T. (Sample)",
    program: "LLB Law",
    region: "Manchester, UK",
    rating: 5,
    quote:
      "OSCOLA citations are always tricky under tight deadlines. The essay had clear legal reasoning, accurate footnotes, and zero formatting issues.",
    service: "Research & Thesis",
    isPlaceholder: true,
  },
  {
    id: "rev-us-1",
    student: "Maya R. (Sample)",
    program: "MS Data Science",
    region: "Austin, USA",
    rating: 5,
    quote:
      "Needed help debugging a machine learning notebook and explaining the evaluation metrics in the report. The code was clean, well-commented, and easy to walk through.",
    service: "Coding Projects",
    isPlaceholder: true,
  },
  {
    id: "rev-au-2",
    student: "Daniel W. (Sample)",
    program: "Master of Business (MBA)",
    region: "Melbourne, Australia",
    rating: 5,
    quote:
      "Clear communication from the initial quote to final delivery. They incorporated my feedback quickly and improved the flow of my executive summary.",
    service: "Report Writing",
    isPlaceholder: true,
  },
  {
    id: "rev-eu-1",
    student: "Sofia M. (Sample)",
    program: "Environmental Policy",
    region: "Amsterdam, Netherlands",
    rating: 5,
    quote:
      "Sent in a rough dissertation chapter for proofreading and structure polishing. The edits sharpened my arguments while keeping my own academic voice.",
    service: "Editing & Proofreading",
    isPlaceholder: true,
  },
];
