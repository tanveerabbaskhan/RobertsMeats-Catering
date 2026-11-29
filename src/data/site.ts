export const site = {
  name: 'Roberts Meats & Catering',
  domain: 'https://robertsmeatsandcatering.com',
  // Google Tag Manager container (added 2026-11-29). GA tracking runs
  // through this container only if a GA4 tag is configured inside it.
  gtmId: 'GTM-NVP57WT2',
  phoneDisplay: '(813) 832-3584',
  phoneHref: '+18138323584',
  heritage: 'Serving South Tampa Since 1974',
  address: '3435 S West Shore Blvd, Tampa, FL 33629',
  addressCaveat: 'Please call ahead for catering pickups, ordering questions or an in-person visit.',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=3435+S+West+Shore+Blvd%2C+Tampa%2C+FL+33629',
  facebookUrl: 'https://web.facebook.com/SouthTampaBBQ',
} as const;

export const listings = [
  { name: 'Facebook', url: 'https://web.facebook.com/SouthTampaBBQ', note: 'Follow Roberts for food, event and seasonal updates.' },
  { name: 'Yelp', url: 'https://www.yelp.com/biz/roberts-meats-and-catering-tampa', note: 'Read customer feedback on Yelp.' },
  { name: 'Uber Eats', url: 'https://www.ubereats.com/store/roberts-meats-and-catering/Y8Vt-6VDTyiPa8pJ8ZdRWQ', note: 'Browse online ordering options on Uber Eats.' },
  { name: 'Postmates', url: 'https://postmates.com/store/roberts-meats-and-catering/Y8Vt-6VDTyiPa8pJ8ZdRWQ', note: 'Browse online ordering options on Postmates.' },
  { name: 'Waze', url: 'https://www.waze.com/live-map/directions/us/fl/tampa/roberts-meats-and-catering?to=place.ChIJTaJ6IubdwogR80bgxSuh25g', note: 'Open driving directions in Waze.' },
  { name: 'Restaurantji', url: 'https://www.restaurantji.com/fl/tampa/roberts-southside/', note: 'View the Roberts listing on Restaurantji.' },
] as const;

export type SourceEvidence = {
  id: string;
  sourceType: 'owner-confirmed' | 'historical-promo' | 'review' | 'framework' | 'proposal';
  captureDate: string;
  reference: string;
  supportedClaims: string[];
  currentValidity: 'current' | 'historical' | 'verify';
};

export const sources: SourceEvidence[] = [
  { id: 'S1', sourceType: 'owner-confirmed', captureDate: '2026-11-12', reference: 'Supplied business details', supportedClaims: ['Business name', 'phone', 'South Tampa heritage since 1974', 'current food truck exists'], currentValidity: 'current' },
  { id: 'S2', sourceType: 'historical-promo', captureDate: '2026-11-12', reference: 'Eight supplied promotional images', supportedClaims: ['Documented food items', 'chef-driven service', 'historic seasonal offers'], currentValidity: 'historical' },
  { id: 'S3', sourceType: 'review', captureDate: '2026-11-12', reference: 'Google review export', supportedClaims: ['Attributed review excerpts', 'historic customer experience'], currentValidity: 'historical' },
  { id: 'S4', sourceType: 'framework', captureDate: '2026-11-12', reference: 'Semantic SEO framework material', supportedClaims: ['Editorial architecture only'], currentValidity: 'verify' },
  { id: 'S5', sourceType: 'framework', captureDate: '2026-11-12', reference: 'Semantic SEO lecture images', supportedClaims: ['Editorial architecture only'], currentValidity: 'verify' },
  { id: 'S6', sourceType: 'proposal', captureDate: '2026-11-12', reference: 'Prior planning drafts', supportedClaims: ['Candidate sitemap and content recommendations'], currentValidity: 'verify' },
  { id: 'S7', sourceType: 'owner-confirmed', captureDate: '2026-11-12', reference: 'Latest user-supplied contact, menu and listing data', supportedClaims: ['Primary phone', 'contact address', 'external profiles', 'platform menu snapshot'], currentValidity: 'current' },
  { id: 'S8', sourceType: 'historical-promo', captureDate: '2026-11-12', reference: 'User-supplied former website archive text', supportedClaims: ['Former MacDill location and hours', 'legacy contact details', 'historic packages, holiday foods, pricing and delivery terms'], currentValidity: 'historical' },
];
