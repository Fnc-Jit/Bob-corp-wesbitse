export const BASE_DOMAIN_PRICE_INR = 40000;
export const SUBDOMAIN_PRICE_INR = 10000;
export const MAX_STANDARD_SUBDOMAINS = 5;

export const SUBDOMAIN_COUNT_OPTIONS = [
  { label: '0 additional subdomains (Base domain only)', value: '0' },
  { label: '1 additional subdomain', value: '1' },
  { label: '2 additional subdomains', value: '2' },
  { label: '3 additional subdomains', value: '3' },
  { label: '4 additional subdomains', value: '4' },
  { label: '5 additional subdomains', value: '5' },
  { label: "More than 5 (we'll contact you)", value: 'more-than-5' },
];

export interface DomainEstimate {
  isCustomQuote: boolean;
  totalPriceInr: number | null;
  formattedEstimate: string;
}

/**
 * Computes domain-based pentest price estimate in INR.
 */
export function calculateDomainEstimate(additionalSubdomains: string): DomainEstimate {
  if (additionalSubdomains === 'more-than-5') {
    return {
      isCustomQuote: true,
      totalPriceInr: null,
      formattedEstimate: 'Custom quote. Our team will contact you.',
    };
  }

  const parsed = Number.parseInt(additionalSubdomains, 10);
  const count = Number.isFinite(parsed) && parsed >= 0 && parsed <= MAX_STANDARD_SUBDOMAINS ? parsed : 0;
  const total = BASE_DOMAIN_PRICE_INR + SUBDOMAIN_PRICE_INR * count;

  return {
    isCustomQuote: false,
    totalPriceInr: total,
    formattedEstimate: `Estimated price: ₹${total.toLocaleString('en-IN')}`,
  };
}
