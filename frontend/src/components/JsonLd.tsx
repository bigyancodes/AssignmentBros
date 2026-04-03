export default function JsonLd() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AssignmentBros',
    url: 'https://assignmentbros.com',
    logo: 'https://assignmentbros.com/favicon.ico',
    description:
      'Professional academic writing service offering expert-crafted essays, coding projects, dissertations, and assignment help worldwide.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'contact@assignmentbros.com',
      availableLanguage: ['English'],
      areaServed: ['AU', 'NP', 'GB', 'US', 'EU', 'AE'],
    },
    sameAs: [
      'https://wa.me/9779800000000',
    ],
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'AssignmentBros',
    url: 'https://assignmentbros.com',
    description:
      'Expert assignment help for students in Australia, Nepal, UK, US, Europe, and Middle East. Essays, coding projects, dissertations & more.',
    email: 'contact@assignmentbros.com',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Academic Writing Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Assignment Writing',
            description: 'Essays, Case Studies, Coursework & Research Papers',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Final Year Projects',
            description: 'BSc, BIT, BBA, MBA & Engineering Projects',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Research & Thesis',
            description: 'Proposal to full draft with methodology',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Coding Projects',
            description: 'Python, Java, C++, Web Dev & Mobile Apps',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Report Writing',
            description: 'Professional academic & field reports',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Editing & Proofreading',
            description: 'Grammar, structure & clarity improvement',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What services does AssignmentBros offer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We offer assignment writing, final year projects, research & thesis, coding projects (Python, Java, C++, Web Dev), report writing, and editing & proofreading services.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is the work plagiarism-free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, every piece of work is 100% original and goes through rigorous plagiarism checks before delivery.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which countries do you serve?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We serve students worldwide including Australia, Nepal, United Kingdom, United States, Europe, and the Middle East & Asia.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I contact AssignmentBros?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can reach us via WhatsApp for instant replies, email at contact@assignmentbros.com, or through our contact form on the website. We are available 24/7.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you guarantee on-time delivery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we respect your deadlines and guarantee on-time delivery for every order.',
        },
      },
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AssignmentBros',
    url: 'https://assignmentbros.com',
    description:
      'Professional assignment help and academic writing services for students worldwide.',
    publisher: {
      '@type': 'Organization',
      name: 'AssignmentBros',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
