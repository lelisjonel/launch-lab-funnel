export const brand = {
  name: 'Launch Lab',
  author: { name: 'Jonel Lelis', url: 'https://jonel.dev' },
};

/** The funnel, in order. `path` is the page, `label` shows in the step bar and funnel map. */
export const steps = [
  { id: 'optin', path: '/', label: 'Sign up', role: 'Lead magnet opt-in' },
  { id: 'offer', path: '/offer', label: 'Offer', role: 'One-time offer (tripwire)' },
  { id: 'checkout', path: '/checkout', label: 'Checkout', role: 'Order form + order bump' },
  { id: 'upsell', path: '/upsell', label: 'Upgrade', role: 'One-click upsell' },
  { id: 'welcome', path: '/welcome', label: 'Done', role: 'Confirmation' },
] as const;

export type StepId = (typeof steps)[number]['id'];

export type ProductId = 'kit' | 'swipe' | 'review';

export const offers: Record<ProductId, { name: string; price: number; was: number; blurb: string }> = {
  kit: {
    name: 'Landing Page Template Kit',
    price: 499,
    was: 1999,
    blurb: '12 conversion-tested page templates for Astro and Webflow, with copy prompts.',
  },
  swipe: {
    name: 'Headline Swipe File',
    price: 299,
    was: 799,
    blurb: '150 headlines, hooks and CTAs that worked, sorted by page type.',
  },
  review: {
    name: '1:1 Page Review',
    price: 1499,
    was: 3500,
    blurb: 'A recorded 20-minute teardown of your landing page with a fix list.',
  },
};

export const leadMagnet = {
  name: 'The 5-Day Landing Page Sprint',
  days: [
    { title: 'One page, one job', text: 'Pick a single goal and write the promise your page has to keep.' },
    { title: 'The first five seconds', text: 'Headline, subhead and hero that pass the squint test.' },
    { title: 'Proof that sells', text: 'Turn screenshots, numbers and quotes into trust.' },
    { title: 'The form people finish', text: 'Fewer fields, better buttons, clear next steps.' },
    { title: 'Ship and measure', text: 'Launch on Astro or Webflow and track the one number that matters.' },
  ],
};

export const testimonials = [
  { quote: 'My sign-up rate doubled after day two. I rewrote one headline.', name: 'Mara D.', role: 'Freelance designer' },
  { quote: 'Short, practical, no fluff. Exactly what a busy founder needs.', name: 'Paolo R.', role: 'SaaS founder' },
  { quote: 'Finally understood why my page looked good but did not convert.', name: 'Kim S.', role: 'Coach' },
];

export const faqs = [
  { q: 'Is the sprint really free?', a: 'Yes. Five short emails, one a day. Unsubscribe any time.' },
  { q: 'Do I need to code?', a: 'No. Every lesson works in Webflow, and there are Astro notes if you build by hand.' },
  { q: 'How long does each day take?', a: 'About 20 minutes to read and 30 to apply to your own page.' },
];

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });
export const formatPrice = (n: number) => peso.format(n);

/** Minutes the one-time offer stays open after the visitor first sees it. */
export const OFFER_MINUTES = 15;
