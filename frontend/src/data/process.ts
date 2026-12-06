import { CheckCircle2, FileUp, MessageSquareText, Sparkles, type LucideIcon } from "lucide-react";

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Share Your Brief",
    description:
      "Send us your topic, rubric, word count, and deadline via WhatsApp or the contact form. Any format or university guideline is welcome.",
    icon: FileUp,
  },
  {
    step: "02",
    title: "Get a Fair Quote",
    description:
      "We review your requirements within minutes and share a clear, student-friendly price with zero hidden fees before you commit.",
    icon: MessageSquareText,
  },
  {
    step: "03",
    title: "Expert Execution",
    description:
      "A subject specialist researches, writes, or codes your work from scratch following your exact referencing style (APA, Harvard, MLA, OSCOLA).",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Review & Submit",
    description:
      "Receive your plagiarism-checked draft ahead of deadline with free revisions included so you can submit with full confidence.",
    icon: CheckCircle2,
  },
];
