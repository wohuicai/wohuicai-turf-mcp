// Public-safe data for the WOHUICAI artificial grass MCP server.
// Contains ONLY public catalog information. No prices are published here;
// No internal cost prices, margins, or supplier details.

export const COMPANY = {
  brand: "WOHUICAI",
  exporter: "Jining Huicai Trading Co., Ltd.",
  location: "Jining, Shandong, China",
  businessType:
    "Artificial grass wholesale exporter (trading company with long-term dedicated production capacity in Renqiu, Hebei, China)",
  focus:
    "B2B wholesale export of artificial grass for distributors, contractors, landscapers, hotels and project buyers. Not retail.",
  qualityAssurance: [
    "Video factory tours available on request",
    "Pre-shipment photo quality control on every order",
    "Test reports available per model and destination market on request",
  ],
  customization: "OEM/ODM customization available (pile height, color, backing, roll size, private label).",
  website: "https://www.wohuicai.com",
  salesContact: "Hailey Wang",
  address: "Jining Development Zone, Jining, Shandong 272000, China",
  email: "sales@wohuicai.com",
  whatsapp: "+86 156 1597 0855",
  whatsappLink: "https://wa.me/8615615970855",
  languages: ["English", "Arabic", "Chinese"],
  hsCode: "5703310000",
  loadingPort: "Xingang, Tianjin, China",
};

export type Category = "landscape" | "sport" | "putting-green" | "colored" | "thatch";

export interface Series {
  id: number;
  name: string;
  category: Category;
  pileHeightMm: [number, number];
  yarn: string;
  applications: string[];
  notes?: string;
}

export const SERIES: Series[] = [
  { id: 1, name: "Army Green Small Turf", category: "landscape", pileHeightMm: [10, 15], yarn: "PE+PP", applications: ["events and exhibitions", "temporary flooring", "budget landscaping", "balconies"] },
  { id: 2, name: "Fruit Green Small Turf", category: "landscape", pileHeightMm: [10, 15], yarn: "PE+PP", applications: ["events", "school activity areas", "budget landscaping", "temporary surfaces"] },
  { id: 3, name: "Emerald Small Turf", category: "landscape", pileHeightMm: [10, 15], yarn: "PE+PP", applications: ["decorative landscaping", "events", "display areas"] },
  { id: 4, name: "Composite Deep-3", category: "landscape", pileHeightMm: [20, 30], yarn: "PE+PP", applications: ["gardens", "residential landscaping", "commercial landscaping"] },
  { id: 5, name: "Mesh Deep-3", category: "landscape", pileHeightMm: [20, 40], yarn: "PE+PP", applications: ["landscaping", "hotels and resorts", "commercial areas", "schools"] },
  { id: 6, name: "Mesh M — 3-Year Warranty", category: "landscape", pileHeightMm: [20, 50], yarn: "PE+PP", applications: ["project landscaping", "hotels", "schools", "playgrounds"], notes: "Project series with 3-year warranty option." },
  { id: 7, name: "Mesh M — 5-Year Warranty", category: "landscape", pileHeightMm: [20, 50], yarn: "PE+PP", applications: ["premium project landscaping", "hotels and resorts", "schools", "playgrounds"], notes: "Project series with 5-year warranty option." },
  { id: 8, name: "Composite Rainbow", category: "colored", pileHeightMm: [20, 40], yarn: "PE+PP", applications: ["kindergartens", "playgrounds", "decorative color zones"] },
  { id: 9, name: "Mesh Rainbow", category: "colored", pileHeightMm: [20, 50], yarn: "PE+PP", applications: ["playgrounds", "schools", "decorative areas"] },
  { id: 10, name: "Mesh Multicolour", category: "colored", pileHeightMm: [20, 50], yarn: "PE+PP", applications: ["playgrounds", "kindergartens", "sports court accents", "decorative areas"] },
  { id: 11, name: "Mesh Autumn — Standard", category: "landscape", pileHeightMm: [20, 50], yarn: "PE+PP", applications: ["landscaping with natural autumn tone", "gardens", "commercial areas"] },
  { id: 12, name: "Mesh Autumn U-Yarn", category: "landscape", pileHeightMm: [20, 50], yarn: "PE+PP (U-shaped yarn)", applications: ["landscaping", "higher-traffic areas", "gardens"] },
  { id: 13, name: "Mesh Small-U (12+8)", category: "landscape", pileHeightMm: [20, 50], yarn: "PE+PP", applications: ["landscaping", "terraces", "balconies", "gardens"] },
  { id: 14, name: "No-Infill Turf", category: "sport", pileHeightMm: [20, 50], yarn: "PE+PP", applications: ["multi-use games areas", "sports courts", "rooftops", "school sports areas"] },
  { id: 15, name: "Football Turf", category: "sport", pileHeightMm: [50, 50], yarn: "PE monofilament", applications: ["football pitches", "training grounds"], notes: "Project qualification requirements may apply depending on the destination market and competition level; please inquire with project details." },
  { id: 16, name: "Single-Colour Putting Green", category: "putting-green", pileHeightMm: [10, 15], yarn: "PE+PP", applications: ["golf putting practice", "mini golf", "putting greens"] },
  { id: 17, name: "Two-Tone Putting Green", category: "putting-green", pileHeightMm: [10, 15], yarn: "PE+PP", applications: ["putting greens", "mini golf", "golf practice areas"] },
  { id: 18, name: "Coloured Putting Green", category: "putting-green", pileHeightMm: [10, 15], yarn: "PE+PP", applications: ["mini golf", "decorative putting areas", "entertainment venues"] },
  { id: 19, name: "Mesh Thatch", category: "thatch", pileHeightMm: [15, 15], yarn: "PE+PP", applications: ["thatch roofing decor", "tiki roofs", "shade structures", "resort decoration"] },
  { id: 20, name: "LD Thatch", category: "thatch", pileHeightMm: [13, 15], yarn: "PE+PP", applications: ["thatch roofing", "gazebos", "resort and garden decoration"] },
  { id: 21, name: "LD Deep-3", category: "landscape", pileHeightMm: [20, 30], yarn: "PE+PP", applications: ["landscaping", "gardens", "commercial areas"] },
  { id: 22, name: "TPR Deep-3", category: "landscape", pileHeightMm: [20, 30], yarn: "PE+PP with TPR backing", applications: ["landscaping", "terraces", "gardens"] },
];

// WOHUICAI does not publish prices. Quotations are prepared per
// specification, quantity and destination port on inquiry.
export const PRICING_POLICY =
  "WOHUICAI does not publish price lists or price ranges. Pricing is quoted per specification, quantity and destination port on inquiry. Please use prepare_inquiry or contact sales@wohuicai.com / WhatsApp +86 156 1597 0855 for a firm quotation (FOB Xingang, CFR or CIF).";

// Approximate loading per 20GP container by pile height (m²) — logistics facts.
export function loadingPer20GP(pileHeightMm: number): number {
  if (pileHeightMm <= 15) return 7000; // range 6000-8000 depending on roll length
  if (pileHeightMm <= 20) return 3500;
  if (pileHeightMm <= 25) return 3000;
  if (pileHeightMm <= 30) return 2800;
  if (pileHeightMm <= 35) return 2500;
  if (pileHeightMm <= 40) return 2200;
  return 1800;
}

export const TRADE_TERMS = {
  moq: "One 20' container (20GP). Mixed loading across series in one container is allowed.",
  containerLoading: {
    "20GP": "approx. 6,000–8,000 m² at ≤15 mm pile; ~3,500 m² at 20 mm; ~3,000 m² at 25 mm; ~2,800 m² at 30 mm; ~2,500 m² at 35 mm; ~2,200 m² at 40 mm; ~1,800 m² at 50 mm (varies with roll length)",
    "40HQ": "roughly double the 20GP loading",
  },
  payment: "30% T/T deposit + 70% against bill of lading copy. Orders under USD 5,000 require 100% prepayment by T/T.",
  leadTime: "Lead time is confirmed at quotation, based on specification, quantity and production schedule at order confirmation.",
  samples: "Samples are free; sample freight is paid by the buyer. Sample photos and tracking number are sent on dispatch.",
  priceTerms: "FOB Xingang (Tianjin). CFR/CIF quotations available on request.",
  hsCode: "5703310000",
  documents: ["Commercial invoice", "Packing list", "Bill of lading", "Certificate of origin"],
  testReports: "Test reports available per model and destination market on request.",
  warranty: "3-year and 5-year warranty options on project series.",
  qualityControl: "Pre-shipment photo QC on every order; video factory tours available.",
  uae: {
    ports: ["Jebel Ali (Dubai)", "Khalifa Port (Abu Dhabi)"],
    duty: "GCC customs duty 5% calculated on CIF value, paid by the buyer.",
    vat: "UAE VAT 5% handled on the buyer side; not included in our quotations.",
    freight:
      "Sea freight is quoted at booking time (it varies by date and routing). Include your destination port in the inquiry to receive CFR/CIF pricing.",
    transitTime: "Sea transit time is confirmed at booking and varies by routing and schedule.",
  },
  howToGetFirmQuote:
    "Email sales@wohuicai.com or WhatsApp +86 156 1597 0855 with: series/spec (pile height, color), quantity in m², destination port, and application. Use the prepare_inquiry tool to generate a ready-to-send inquiry.",
};

export const FAQ: Array<{ question: string; answer: string }> = [
  {
    question: "What is your minimum order quantity (MOQ)?",
    answer:
      "One 20' container (20GP). You may mix different series and pile heights in one container, so a single container can cover several projects or restock multiple stores.",
  },
  {
    question: "How much grass fits in one 20' container?",
    answer:
      "It depends on pile height: roughly 6,000–8,000 m² for short pile (≤15 mm), about 2,800 m² at 30 mm, and about 1,800 m² at 50 mm. A 40HQ holds roughly double. Use get_quote_process for a loading estimate for your spec.",
  },
  {
    question: "Are samples available?",
    answer:
      "Yes. Samples are free; you only pay the sample freight. We send sample photos and the tracking number on dispatch. Tell us the series and pile height you want to test.",
  },
  {
    question: "Can you customize pile height, color or backing?",
    answer:
      "Yes, OEM/ODM customization is available, including pile height, colors, backing options, roll sizes and private labeling. Lead time for custom colors is confirmed at quotation.",
  },
  {
    question: "What are your payment terms?",
    answer:
      "30% T/T deposit + 70% against the bill of lading copy. For orders under USD 5,000, payment is 100% T/T in advance.",
  },
  {
    question: "What is the lead time?",
    answer: "Lead time is confirmed at quotation, based on the specification, quantity and production schedule at order confirmation. Please share your required delivery date in the inquiry so we can confirm the schedule with your quotation.",
  },
  {
    question: "How do you control quality?",
    answer:
      "Every order gets pre-shipment photo quality control, and video factory tours are available before ordering. Test reports are available per model and destination market on request.",
  },
  {
    question: "Do you offer a warranty?",
    answer: "Project series come with 3-year and 5-year warranty options, depending on the series and application.",
  },
  {
    question: "What documents do you provide for customs clearance?",
    answer:
      "Commercial invoice, packing list, bill of lading and certificate of origin. Additional test reports can be provided per model and destination market on request.",
  },
  {
    question: "What will I pay in duty and tax in the UAE?",
    answer:
      "GCC customs duty is 5% on the CIF value, paid by the buyer. UAE VAT of 5% is handled on the buyer side and is not included in our quotations. Main ports: Jebel Ali (Dubai) and Khalifa Port (Abu Dhabi).",
  },
  {
    question: "How do I get a firm price?",
    answer:
      "Send your spec (series, pile height, color), quantity in m², destination port and application to sales@wohuicai.com or WhatsApp +86 156 1597 0855. The prepare_inquiry tool can draft the inquiry for you. We do not publish price lists; every quotation is prepared per specification, quantity and destination port.",
  },
  {
    question: "Are you a factory or a trading company?",
    answer:
      "WOHUICAI is the export brand of Jining Huicai Trading Co., Ltd., a trading company with long-term dedicated production capacity in Renqiu, Hebei. We offer video factory tours and pre-shipment photo QC so you can verify production and quality before shipment.",
  },
];

export const LOADING_TABLE: Array<{ pileHeight: string; per20GP: string }> = [
  { pileHeight: "≤15 mm", per20GP: "approx. 6,000–8,000 m²" },
  { pileHeight: "20 mm", per20GP: "approx. 3,500 m²" },
  { pileHeight: "25 mm", per20GP: "approx. 3,000 m²" },
  { pileHeight: "30 mm", per20GP: "approx. 2,800 m²" },
  { pileHeight: "35 mm", per20GP: "approx. 2,500 m²" },
  { pileHeight: "40 mm", per20GP: "approx. 2,200 m²" },
  { pileHeight: "50 mm", per20GP: "approx. 1,800 m²" },
];
