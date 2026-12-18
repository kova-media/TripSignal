import data from './small-airport-guides.json';

// Practical guides for small airports (Damian, Dec 18, 2026): the fields
// the big travel sites skip, answered with verified facts only. Every
// section carries its sources, and a section with nothing verified does
// not exist in the data at all, so the template can never render a guess.
//
// Two tiers, one template:
// - Fare-covered small airports (in COVERED_AIRPORTS) get this guide on
//   top of their fare hub, layover guide and deal feed.
// - Tiny fields like MHK get the guide alone. A watch still works there,
//   because watches accept any airport, but they join no seed rotation:
//   seeds are an explicit route list, so a guide costs no credits.
export type GuideSection = {
  id: string;
  heading: string;
  shortAnswer: string;
  paragraphs: string[];
  bullets: string[];
  sources: Array<{ label: string; url: string }>;
};

export type SmallAirportGuide = {
  code: string;
  name: string;
  city: string;
  state: string;
  address: string;
  tagline: string;
  checked: string;
  quickFacts: Array<{ label: string; value: string }>;
  sections: GuideSection[];
  faqs: Array<{ q: string; a: string }>;
};

export const SMALL_AIRPORT_GUIDES: SmallAirportGuide[] = data as SmallAirportGuide[];

export function getSmallAirportGuide(code: string): SmallAirportGuide | null {
  return SMALL_AIRPORT_GUIDES.find((g) => g.code === code.toUpperCase()) ?? null;
}
