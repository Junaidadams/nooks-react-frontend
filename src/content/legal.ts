export type LegalSection = {
  heading: string
  text: string
}

export const privacySections: LegalSection[] = [
  {
    heading: 'What we collect',
    text: 'We collect basic details such as your name, email address and business information so we can create and manage accounts and listings.',
  },
  {
    heading: 'How we use it',
    text: 'Your information helps us verify halaal certification, display listings and improve Nooks.',
  },
  {
    heading: 'What is public',
    text: 'Business details that are submitted for a listing, such as the name, contact details and address, are visible to everyone on Nooks.',
  },
  {
    heading: 'Keeping data safe',
    text: 'We use security measures to protect your information, but no system is completely secure.',
  },
  {
    heading: 'Your choices',
    text: 'You can ask us to update or delete your data by emailing hello@nooks.co.za.',
  },
  {
    heading: 'Updates',
    text: 'If we change this policy we will update this page so you can see what is new.',
  },
]

export const termsSections: LegalSection[] = [
  {
    heading: 'Accuracy of information',
    text: 'Listings must give accurate and truthful information about the business.',
  },
  {
    heading: 'Halaal certification',
    text: 'Businesses that present themselves as certified must provide valid certification from a recognised certifying body. Documents must be current and not expired.',
  },
  {
    heading: 'Responsibility to update',
    text: 'Businesses are responsible for telling us when their certification status or business details change.',
  },
  {
    heading: 'No misrepresentation',
    text: 'Falsified or misleading information may result in a listing being removed without notice.',
  },
  {
    heading: 'Content review',
    text: 'Submitted content, including text, images and documents, may be reviewed by our team before it is published.',
  },
  {
    heading: 'Right to reject',
    text: 'We may reject or remove any listing that does not comply with our standards or these terms. Submitting a listing does not guarantee approval.',
  },
  {
    heading: 'Contact details',
    text: 'Contact details given for a business, such as email, phone and address, must be correct and reachable.',
  },
  {
    heading: 'Liability',
    text: 'Nooks is not liable for disputes between customers and listed businesses.',
  },
  {
    heading: 'Violations',
    text: 'Repeated violations of these terms may result in permanent suspension from Nooks.',
  },
]
