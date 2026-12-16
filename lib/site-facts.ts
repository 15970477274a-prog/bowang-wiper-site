/**
 * Canonical company facts — the single source of truth for the numbers that
 * appear across the site (structured data, product metrics, sitemap, etc.).
 *
 * Keep this file in sync with the owner-confirmed figures. Any new page that
 * publishes a company number should read it from here instead of hard-coding
 * a string, so a fact can only ever be wrong in one place.
 */
export const SITE_FACTS = {
  /** Year the company was founded. */
  foundedYear: 2007,
  /** "18+" years of experience (display string). */
  yearsInBusiness: "18+",
  /** Countries served (display string). */
  countriesServed: "60+",
  /** Two production plants (Ningbo + Pingxiang), combined area. */
  factoryArea: "20,000+㎡",
  /** Warehouse beside Ningbo port. */
  warehouseArea: "8,000㎡",
  /** Annual blade output. */
  annualOutput: "10M+",
  /** Daily blade output. */
  dailyOutput: "50,000",
  /** Employees (display string). */
  employees: "128+",
  /** Minimum order quantity per model. */
  moq: 500,
  /** MOQ per size. */
  moqPerSize: 100,
  /** Lead times (display strings). */
  leadTimeStock: "7 days",
  leadTimeCustom: "15–35 days",
  leadTimeTooling: "30–50 days",
  sampleLeadTime: "7–15 days",
  /** Certification identifiers. */
  isoCertificate: "No.134956",
  isoBody: "NQA",
  ceCertificate: "No.M.2022.206.C79712",
  ceBody: "UDEM",
  /** Contact details. */
  phone: "+8618867886795",
  email: "bwb@bwwiper.com",
  address: {
    street: "No.399 Minhe Road, Zhenhai District",
    city: "Ningbo",
    region: "Zhejiang",
    postalCode: "315202",
    country: "CN",
  },
  siteUrl: "https://www.lelionautopart.com",
  companyName: "Ningbo Zhenhai Bowang Autoparts Co., Ltd.",
  legalName: "宁波镇海博王汽车配件有限公司",
  brandName: "Lelion Autoparts",
} as const;
