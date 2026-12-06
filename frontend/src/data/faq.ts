export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "services",
    question: "What services does AssignmentBros offer?",
    answer:
      "We offer assignment writing, final year projects, research & thesis support, coding projects (Python, Java, C++, Web & Mobile Apps), report writing, and editing & proofreading services.",
  },
  {
    id: "plagiarism",
    question: "Is the work plagiarism-free?",
    answer:
      "Yes, every piece of work is written from scratch according to your rubric and goes through thorough plagiarism and quality checks before delivery.",
  },
  {
    id: "countries",
    question: "Which countries and universities do you support?",
    answer:
      "We serve students worldwide including Australia, Nepal (TU, PU, KU), United Kingdom, United States, Europe, and the Middle East & Asia, adapting to APA, Harvard, MLA, Chicago, and OSCOLA styles.",
  },
  {
    id: "turnaround",
    question: "How fast can you deliver urgent assignments?",
    answer:
      "Turnaround depends on length and complexity. Short essays and coding fixes can often be completed within 24–48 hours, while larger dissertations and capstone projects are delivered in scheduled milestones.",
  },
  {
    id: "revisions",
    question: "What if I need revisions after receiving my draft?",
    answer:
      "We include free revisions aligned with your original brief and rubric so that every detail matches what your course requires.",
  },
  {
    id: "privacy",
    question: "Is my personal information kept confidential?",
    answer:
      "Absolutely. We never share your personal details, university information, or submitted files with third parties.",
  },
  {
    id: "contact",
    question: "How can I contact AssignmentBros for a quote?",
    answer:
      "You can message us directly on WhatsApp for an instant reply, email contact@assignmentbros.com, or submit your brief through the contact form on this page. We are available 24/7.",
  },
];
