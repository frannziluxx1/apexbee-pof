// Apex Bee icon system v2 — one hand-drawn SVG set.
// Every icon: 24x24 grid, stroke 1.6, round caps/joins, currentColor, no fill
// (except tiny status dots). Each glyph is drawn for the meaning it labels:
// services, practices, values, process steps, industries, solutions, contact.
const P = {
  'arrow-right': '<path d="M4 12h15M13 6l6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  'arrow-up-right': '<path d="M6 18L18 6M9 6h9v9"/>',
  'chevron-down': '<path d="M6 9l6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  // Practices
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  cpu: '<rect x="7" y="7" width="10" height="10" rx="2"/><rect x="10.2" y="10.2" width="3.6" height="3.6" rx="1"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>',
  'play-circle': '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
  // Services
  fingerprint: '<path d="M4.8 9.5a7.2 7.2 0 0 1 14.4 0c0 3-.4 5.4-1.1 7.8"/><path d="M7.6 10a4.4 4.4 0 0 1 8.8 0c0 3.4-.5 6-1.4 8.6"/><path d="M10.4 10.4v3.4c0 2.4-.4 4.6-1.2 6.4"/><path d="M4.9 13.8c-.2 2.2-.8 4.2-1.7 6"/>',
  trending: '<path d="M3.5 17.5L9 12l3.5 3.5L20 8"/><path d="M14.5 8H20v5.5"/><path d="M3.5 20.5h17"/>',
  layout: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M9 9v10.5"/><circle cx="6.2" cy="6.7" r=".7" fill="currentColor"/>',
  store: '<path d="M4.5 10L6 4.5h12L19.5 10"/><path d="M4.5 10a2.4 2.4 0 0 0 4.8 0 2.4 2.4 0 0 0 4.8 0 2.4 2.4 0 0 0 4.8 0"/><path d="M5.5 13.5V20h13v-6.5"/><path d="M9.5 20v-4.5h5V20"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/><path d="M13.5 4.5l-3 15"/>',
  sparkles: '<path d="M11 4l1.7 4.8L17.5 10.5l-4.8 1.7L11 17l-1.7-4.8L4.5 10.5l4.8-1.7z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  message: '<path d="M20 12.5a8 8 0 0 1-11.6 7.1L4 20.5l.9-4.2A8 8 0 1 1 20 12.5z"/><circle cx="8.5" cy="12.5" r=".9" fill="currentColor"/><circle cx="12" cy="12.5" r=".9" fill="currentColor"/><circle cx="15.5" cy="12.5" r=".9" fill="currentColor"/>',
  clapper: '<path d="M4 10h16v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M4.2 10L5.4 4.8A1.5 1.5 0 0 1 7.2 3.7l11.6 2.2a1.5 1.5 0 0 1 1.2 1.8L19.6 10"/><path d="M8.5 4.6l2 5M13 5.4l2 4.6"/>',
  // Values
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/>',
  'file-text': '<path d="M6 3.5h8L19 8v12.5H6z"/><path d="M14 3.5V8h5"/><path d="M9 12.5h6M9 16h6"/>',
  'pen-ruler': '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/><path d="M3 21h7"/>',
  scale: '<path d="M12 4v13M8 20.5h8"/><path d="M5 7h14"/><path d="M5 7l-2.5 5.5a3.4 3.4 0 0 0 5 0zM19 7l-2.5 5.5a3.4 3.4 0 0 0 5 0z"/><circle cx="12" cy="4" r="1"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16.5 6.5l3 3M13.8 9.2l2.4 2.4"/>',
  // Media capabilities
  scissors: '<circle cx="6" cy="7" r="2.8"/><circle cx="6" cy="17" r="2.8"/><path d="M8.2 9L20 19.5M8.2 15L20 4.5"/>',
  video: '<rect x="3" y="7" width="12.5" height="10" rx="2"/><path d="M15.5 10.5l5.5-3v9l-5.5-3z"/>',
  orbit: '<circle cx="12" cy="12" r="3"/><path d="M20.2 9.5A9 9 0 1 0 21 13"/><circle cx="20.5" cy="6.5" r="1.8"/>',
  lightbulb: '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3.5a6 6 0 0 1 3.6 10.8c-.7.6-1.1 1.3-1.1 2.2h-5c0-.9-.4-1.6-1.1-2.2A6 6 0 0 1 12 3.5z"/>',
  smartphone: '<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M10.8 18h2.4"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.9 1.8-1.8 0-.8-.6-1.3-.6-2.1 0-.9.8-1.6 1.8-1.6h2a4 4 0 0 0 4-4c0-4.1-4-7.5-9-7.5z"/><circle cx="7.8" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7.3" r="1" fill="currentColor"/><circle cx="16.2" cy="10" r="1" fill="currentColor"/>',
  // Standards / meta
  'file-check': '<path d="M6 3.5h8L19 8v12.5H6z"/><path d="M14 3.5V8h5"/><path d="M9.3 14.5l2 2 3.7-4"/>',
  receipt: '<path d="M6 3.5h12V20l-2-1.4L14 20l-2-1.4L10 20l-2-1.4L6 20z"/><path d="M9.5 8h5M9.5 11.5h5"/>',
  'shield-check': '<path d="M12 3.5l7 2.5v6c0 4.5-3 7.3-7 8.5-4-1.2-7-4-7-8.5V6z"/><path d="M9 11.8l2.2 2.2L15.5 9.5"/>',
  layers: '<path d="M12 3.5L21 8l-9 4.5L3 8z"/><path d="M4 12.5l8 4 8-4M4 16.5l8 4 8-4"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M15.5 5.4a3.5 3.5 0 0 1 0 6.2M17.8 15.3c1.6.7 2.5 2.3 2.9 4.7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  'calendar-check': '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M9 15l2.2 2.2L15.5 13"/>',
  // Process
  ear: '<path d="M6 10.5a6 6 0 0 1 12 0c0 2.8-1.8 3.8-3.3 5.3C13.5 17 13.2 19 11.2 19A3 3 0 0 1 8.2 16"/><path d="M9.5 10.5a2.5 2.5 0 0 1 5 0c0 1.4-.9 1.9-1.7 2.9"/>',
  shapes: '<circle cx="8" cy="8" r="4.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/><path d="M17 3.5l3.8 6.5h-7.6z"/>',
  hammer: '<path d="M13.5 5.5a4.2 4.2 0 0 1 5.6-4L16.5 4l1.8 1.8 2.5-2.6a4.2 4.2 0 0 1-5.3 5.3L7 17a2 2 0 0 1-2.8-2.8z"/>',
  'package-check': '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/><path d="M15.8 16.8l1.6 1.6 3-3.2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  rocket: '<path d="M12 15.5c5-2.5 7.5-7.5 7.5-12-4.5 0-9.5 2.5-12 7.5L4 14l3.5.5L8 18z"/><circle cx="14.5" cy="9.5" r="1.8"/><path d="M6.5 15.5c-1.8.4-3 2-3.5 5 3-.5 4.6-1.7 5-3.5"/>',
  send: '<path d="M21 3.5L10.5 14M21 3.5l-6.8 17-3.7-6.5L4 10.3z"/>',
  phone: '<path d="M5.5 4h3.6l1.5 4.5-2.2 1.8a13 13 0 0 0 5.3 5.3l1.8-2.2L20 14.9v3.6a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3.5 6.2 2 2 0 0 1 5.5 4z"/>',
  // Industries
  cloche: '<path d="M4 17.5a8 8 0 0 1 16 0z"/><path d="M2.5 20.5h19"/><circle cx="12" cy="7" r="1.3"/><path d="M12 8.3v1.2"/>',
  landmark: '<path d="M4 20.5h16M5 20.5v-9M9.7 20.5v-9M14.3 20.5v-9M19 20.5v-9"/><path d="M3 11.5L12 4l9 7.5z"/>',
  'shopping-bag': '<path d="M5.5 8h13l-1 12.5h-11z"/><path d="M9 10.5V6.5a3 3 0 0 1 6 0v4"/>',
  monitor: '<rect x="3" y="4.5" width="18" height="12.5" rx="2"/><path d="M9 20.5h6M12 17v3.5"/>',
  truck: '<path d="M3 7h11v10H3zM14 10.5h3.8L21 14v3h-7"/><circle cx="7" cy="18.5" r="1.8"/><circle cx="17" cy="18.5" r="1.8"/><path d="M8.8 18.5h6.4"/>',
  shirt: '<path d="M9 4.5L4 7.5l2 3.5 2-1V20h8v-10l2 1 2-3.5-5-3a3 3 0 0 1-6 0z"/>',
  // Solutions / misc
  building: '<rect x="5.5" y="3.5" width="13" height="17" rx="1.5"/><path d="M9 7.5h2M13 7.5h2M9 11h2M13 11h2M9 14.5h2M13 14.5h2"/><path d="M10.5 20.5v-3h3v3"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20.5 3.5v4h-4"/>',
  'mouse-click': '<path d="M9.5 4.5L18 12l-5 .8-2.2 4.7z"/><path d="M4.5 4.5l1.8 1.8M3.5 9.5h2.6M6.5 3.5v2.6"/>',
  workflow: '<rect x="3.5" y="3.5" width="6" height="6" rx="1.8"/><rect x="14.5" y="14.5" width="6" height="6" rx="1.8"/><path d="M9.5 6.5H15a2 2 0 0 1 2 2v6M14.5 17.5H9a2 2 0 0 1-2-2v-6"/>',
  share: '<circle cx="6" cy="12" r="2.8"/><circle cx="17.5" cy="5.5" r="2.8"/><circle cx="17.5" cy="18.5" r="2.8"/><path d="M8.6 10.6l6.3-3.7M8.6 13.4l6.3 3.7"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  'map-pin': '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/>',
  'help-circle': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.4V14"/><circle cx="12" cy="17" r=".9" fill="currentColor"/>',
  route: '<circle cx="6" cy="19" r="2.8"/><circle cx="18" cy="5" r="2.8"/><path d="M8.8 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h.2"/>',
  tag: '<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8" cy="8" r="1.4"/>',
  briefcase: '<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V6a3 3 0 0 1 6 0v1.5M3 13h18"/>'
};

export const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.check}</svg>`;

export const PRACTICE_ICONS = { strategy: 'compass', technology: 'cpu', media: 'play-circle' };

export const SERVICE_ICONS = {
  'brand-strategy-identity': 'fingerprint',
  'business-growth-consulting': 'trending',
  'ui-ux-product-design': 'layout',
  'web-ecommerce-development': 'store',
  'software-product-engineering': 'code',
  'ai-automation-integration': 'sparkles',
  'messaging-social-commerce': 'message',
  'content-media-production': 'clapper'
};

export const SOLUTION_ICONS = {
  'ecommerce-website-development': 'shopping-bag',
  'corporate-website-development': 'building',
  'custom-software-development': 'code',
  'ai-business-automation': 'sparkles',
  'whatsapp-business-integration': 'message',
  'brand-identity-design': 'fingerprint',
  'ui-ux-product-design': 'layout',
  'video-media-production': 'clapper',
  'social-media-content-production': 'share',
  'website-redesign': 'refresh',
  'landing-page-design': 'mouse-click',
  'business-automation-systems': 'workflow'
};

export const INDUSTRY_ICONS = {
  'Food & Hospitality': 'cloche',
  'Finance': 'landmark',
  'E-commerce & Retail': 'shopping-bag',
  'Technology & SaaS': 'monitor',
  'Media & Entertainment': 'play-circle',
  'Logistics': 'truck',
  'Fashion & Lifestyle': 'shirt'
};

export const VALUE_ICONS = {
  Intent: 'target', Clarity: 'eye', 'Clarity in writing': 'file-text',
  Craft: 'pen-ruler', Honesty: 'scale', Ownership: 'key'
};

export const CAPABILITY_ICONS = {
  'Video Editing': 'scissors', 'Professional Videography': 'video',
  'Motion Design': 'orbit', 'Creative Direction': 'lightbulb',
  'Digital Content Creation': 'smartphone', 'Graphic Design': 'palette'
};

export const PROCESS_ICONS = ['ear', 'shapes', 'hammer', 'package-check'];

// Semantic icon for a named process step, by what the step actually does.
export function stepIcon(title) {
  const t = String(title).toLowerCase();
  if (/(listen|discover|audit|research|map|review|diagnose|understand|review)/.test(t)) return 'search';
  if (/(strategy|plan|shape|scope|design|structure|direct|position)/.test(t)) return 'pen-ruler';
  if (/identity/.test(t)) return 'fingerprint';
  if (/prototype/.test(t)) return 'layout';
  if (/(build|create|produce|connect|edit|load|develop|refine)/.test(t)) return 'hammer';
  if (/(launch|deliver|deploy|handover|hand over|guideline|support|train|improve|test)/.test(t)) return 'rocket';
  return 'check';
}
