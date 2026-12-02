/**
 * Experience section configuration.
 * Dates, organization details, and responsibilities can be edited directly here.
 */
export const experienceConfig = {
  enabled: true,
  sectionTitle: 'Internship Experience',
  sectionSubtitle:
    'Hands-on software quality validation, workflow verification, and collaborative delivery.',
  items: [
    {
      id: 'wysele-intern',
      role: 'Software Development Intern',
      organization: 'Wysele Technologies LLP',
      period: 'June 2026 – December 2026', // Editable internship dates
      location: 'Hyderabad, India',
      highlights: [
        'Conducted functional testing across core platform modules to ensure reliable user journeys.',
        'Prepared and executed structured test cases for job seeker, employer, and administrative workflows.',
        'Validated end-to-end application workflows including registration, matching, notifications, and profile updates.',
        'Identified, documented, and reported defects with clear reproduction steps and verified implemented fixes.',
      ],
      technologies: [
        'Functional Testing',
        'Test Case Execution',
        'Workflow Validation',
        'Bug Reporting & Verification',
      ],
    },
  ],
};
