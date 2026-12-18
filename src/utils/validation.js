export const INQUIRY_CATEGORIES = [
  'Internship Opportunity',
  'Job Opportunity',
  'Project Collaboration',
  'Freelance Enquiry',
  'General Enquiry',
];

const ACCEPTED_INQUIRY_ALIASES = new Map([
  ['Internship Opportunity', 'Internship Opportunity'],
  ['Job Opportunity', 'Job Opportunity'],
  ['Project Collaboration', 'Project Collaboration'],
  ['Freelance Enquiry', 'Freelance Enquiry'],
  ['Freelance Inquiry', 'Freelance Enquiry'],
  ['General Enquiry', 'General Enquiry'],
  ['General Inquiry', 'General Enquiry'],
]);

export function normalizeInquiryType(value) {
  if (typeof value !== 'string') return '';
  return ACCEPTED_INQUIRY_ALIASES.get(value.trim()) || '';
}

export const CONTACT_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 100,
  EMAIL_MAX: 254,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 3000,
};

const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function hasControlCharacters(value) {
  if (typeof value !== 'string') return false;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code < 32 || code === 127) {
      return true;
    }
  }
  return false;
}

export function sanitizeHeaderText(value) {
  if (typeof value !== 'string') return '';
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    out += code < 32 || code === 127 ? ' ' : value[i];
  }
  return out.replace(/\s+/g, ' ').trim();
}

export function validateContactForm(values = {}) {
  const errors = {};
  const rawName = typeof values.name === 'string' ? values.name : '';
  const rawEmail = typeof values.email === 'string' ? values.email : '';
  const rawInquiryType = typeof values.inquiryType === 'string' ? values.inquiryType : '';
  const rawMessage = typeof values.message === 'string' ? values.message : '';

  const name = rawName.trim();
  const email = rawEmail.trim();
  const inquiryType = rawInquiryType.trim();
  const message = rawMessage.trim();

  if (!name || name.length < CONTACT_LIMITS.NAME_MIN) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > CONTACT_LIMITS.NAME_MAX) {
    errors.name = 'Full name must be 100 characters or fewer.';
  } else if (hasControlCharacters(rawName)) {
    errors.name = 'Full name contains invalid characters.';
  }

  if (!email || email.length > CONTACT_LIMITS.EMAIL_MAX || !EMAIL_RE.test(email) || hasControlCharacters(rawEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!inquiryType || !normalizeInquiryType(inquiryType)) {
    errors.inquiryType = 'Please select a valid inquiry type.';
  }

  if (!message || message.length < CONTACT_LIMITS.MESSAGE_MIN) {
    errors.message = 'Please write a message of at least 10 characters.';
  } else if (message.length > CONTACT_LIMITS.MESSAGE_MAX) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return errors;
}
