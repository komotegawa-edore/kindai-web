const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

export const ga4Id = measurementId && /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : undefined;

export const amazonClickOptOutCookie = "drilleo_amazon_click_opt_out";
