import type { SiteData } from '@/types'

export const fallbackData: SiteData = {
  name: 'Summit Justice Law',
  tagline: 'Sample Law Firm Startup',
  phone: '(555) 555-5555',
  email: 'contact@examplelawfirm.com',
  address: 'Sample Office Location',
  officeHours: ['Mon–Fri: 8:30 AM – 5:30 PM', 'Emergency inquiries accepted'],
  hero: {
    eyebrow: 'Professional Legal Representation',
    heading: 'Sample startup page for a modern law firm.',
    subheading:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
    highlights: [
      { value: 'Focused', label: 'Legal Services' },
      { value: 'Modern', label: 'Client Intake' },
      { value: 'Clear', label: 'Case Process' },
    ],
  },
  about: {
    heading: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    features: [
      { title: 'Client-Focused Representation', description: 'Designed as a modern sample startup page for personal injury and criminal defense law firms.' },
      { title: 'Clear Communication', description: 'Donec sed odio dui. Nulla vitae elit libero, a pharetra augue.' },
      { title: 'Organized Case Process', description: 'Praesent commodo cursus magna, vel scelerisque nisl consectetur et.' },
    ],
  },
  stats: [
    { value: '24/7', label: 'Intake Access' },
    { value: 'Free', label: 'Initial Consultation' },
    { value: 'Sample', label: 'Startup Template' },
    { value: '(555)', label: '555-5555' },
  ],
  practiceAreas: [
    { _id: '1', number: '01', title: 'Personal Injury', slug: 'personal-injury', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis.' },
    { _id: '2', number: '02', title: 'Car Accidents', slug: 'car-accidents', description: 'Donec ullamcorper nulla non metus auctor fringilla. Curabitur blandit tempus porttitor.' },
    { _id: '3', number: '03', title: 'Truck Accidents', slug: 'truck-accidents', description: 'Maecenas faucibus mollis interdum. Praesent commodo cursus magna, vel scelerisque nisl.' },
    { _id: '4', number: '04', title: 'Criminal Defense', slug: 'criminal-defense', description: 'Aenean lacinia bibendum nulla sed consectetur. Nullam id dolor id nibh ultricies vehicula.' },
    { _id: '5', number: '05', title: 'DUI / DWI', slug: 'dui-dwi', description: 'Cras justo odio, dapibus ac facilisis in, egestas eget quam. Integer posuere erat a ante.' },
    { _id: '6', number: '06', title: 'Drug Charges', slug: 'drug-charges', description: 'Etiam porta sem malesuada magna mollis euismod. Morbi leo risus, porta ac consectetur ac.' },
  ],
  process: [
    { step: '1', title: 'Consultation', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { step: '2', title: 'Review', description: 'Curabitur blandit tempus porttitor. Integer posuere erat a ante.' },
    { step: '3', title: 'Strategy', description: 'Vestibulum id ligula porta felis euismod semper.' },
    { step: '4', title: 'Resolution', description: 'Maecenas faucibus mollis interdum. Donec sed odio dui.' },
  ],
  testimonial: {
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante."',
    attribution: 'Replace this with a real client review, attorney quote, or firm mission statement.',
  },
  faqs: [
    { _id: 'f1', question: 'Do you offer free consultations?', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed odio dui.' },
    { _id: 'f2', question: 'Can this be customized for a real firm?', answer: 'Yes. Replace the placeholder copy, branding, colors, images, and contact details.' },
    { _id: 'f3', question: 'Can this be rebuilt inside Wix?', answer: 'Yes. The sections are organized so they can be recreated in Wix using reusable page blocks.' },
    { _id: 'f4', question: 'What phone number is used?', answer: 'The sample phone number is (555) 555-5555.' },
  ],
  awards: [
    { title: 'Sample Award', organization: 'Legal Association of America', year: '2024' },
    { title: 'Top Rated Attorney', organization: 'Super Lawyers', year: '2023' },
    { title: 'Client Champion', organization: 'Martindale-Hubbell', year: '2024' },
  ],
  caseResults: [
    { _id: 'r1', amount: '$2.4M', label: 'Car Accident Settlement', description: 'Spinal injury resulting from a rear-end collision on the interstate.' },
    { _id: 'r2', amount: '$1.1M', label: 'Truck Accident Verdict', description: 'Commercial truck driver negligence case resulting in jury verdict.' },
    { _id: 'r3', amount: 'Not Guilty', label: 'DUI / DWI Defense', description: 'All charges dismissed after thorough investigation of traffic stop.' },
    { _id: 'r4', amount: '$875K', label: 'Slip & Fall Settlement', description: 'Premises liability case settled prior to trial.' },
    { _id: 'r5', amount: '$3.2M', label: 'Personal Injury Verdict', description: 'Traumatic brain injury case following construction site accident.' },
    { _id: 'r6', amount: 'Charges Dropped', label: 'Drug Charge Defense', description: 'Illegal search and seizure motion granted, charges dropped.' },
  ],
  secondCta: {
    heading: 'Get your case evaluated — no commitment required.',
    body: 'Tell us what happened and we\'ll reach out to discuss your options.',
  },
  footer: {
    disclaimer:
      'Attorney advertising. This website is for informational purposes only and does not create an attorney-client relationship. Replace placeholder content with firm-approved legal language before launch.',
  },
}
