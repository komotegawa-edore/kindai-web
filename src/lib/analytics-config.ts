const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

export const ga4Id = measurementId && /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : undefined;
