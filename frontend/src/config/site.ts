export const siteConfig = {
  name: "AssignmentBros",
  url: "https://assignmentbros.com",
  email: "contact@assignmentbros.com",
  whatsapp: {
    number: "9779800000000",
    display: "+977 980 0000 000",
  },
  location: "Kathmandu, Nepal",
  social: {
    twitter: "",
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

/**
 * Builds a wa.me link, optionally with a prefilled message.
 */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
