/** Public company information — shown in-app and in generated PDFs. */

export const COMPANY = {
  legalName: 'IDEAL BOILER INSTALLATION LTD',
  tradingAs: 'BoilerNest',
  tagline: 'Heating & air-conditioning, installed with care.',
  email: 'hello@idealboilerinstallation.co.uk',
  phone: '+44 20 7946 0958',
  website: 'https://www.idealboilerinstallation.co.uk',
  addressLines: ['Unit 4, Riverside Trade Park', 'London', 'E1 8FA', 'United Kingdom'],
  hours: 'Mon–Fri 8:00–18:00 · Sat 9:00–14:00',
  registrationNote:
    'Registered in England & Wales. Gas Safe registered engineers. All work carried out to current regulations.',
} as const;

export const WELCOME_PDF_MESSAGE =
  'Thank you for choosing IDEAL BOILER INSTALLATION LTD. Your request has been received and our team will contact you to coordinate the next steps.';

export const THANK_YOU_PDF_MESSAGE =
  'We appreciate your trust. If you have any questions about your request, reach us using the contact details above.';
