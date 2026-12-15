export interface TrustPoint {
  title: string;
  description: string;
}

export interface ReviewItem {
  author: string;
  suburb: string;
  text: string;
}

export interface SiteConfig {
  name: string;
  phone: string;
  phoneHref: string;
  email: string;
  siteUrl: string;
  suburb: string;
  state: string;
  postcode: string;
  licenceNumber: string;
  abn: string;
  hours: string;
  guarantee: string;
  responseTime: string;
  formEndpoint: string;
  showReviews: boolean;
  reviews: ReviewItem[];
  trustPoints: TrustPoint[];
}

export const siteConfig: SiteConfig = {
  name: "[BUSINESS NAME]",
  phone: "[PHONE]",
  phoneHref: "",
  email: "",
  siteUrl: "https://example.com.au",
  suburb: "Rouse Hill",
  state: "NSW",
  postcode: "2155",
  licenceNumber: "",
  abn: "",
  hours: "24 hours, 7 days",
  guarantee: "",
  responseTime: "",
  formEndpoint: "",
  showReviews: false,
  reviews: [],
  // CONFIRM WITH PLUMBER BEFORE LAUNCH
  trustPoints: [
    {
      title: "Licensed NSW plumbers",
      description:
        "Every job is carried out by a licensed plumber working to NSW plumbing standards.",
    },
    {
      title: "Fixed price quoted before work starts",
      description:
        "You get the full repair price upfront and agree to it before any work begins.",
    },
    {
      title: "Local to The Hills District",
      description:
        "Based in Rouse Hill so we know the local estates, water pressure zones and pipework.",
    },
    {
      title: "Photos and a written summary of every repair",
      description:
        "We take clear photos of the burst pipe and write down what was fixed for your records or insurer.",
    },
  ],
};

export function getPhoneHref(): string {
  if (siteConfig.phoneHref) {
    return siteConfig.phoneHref;
  }
  return `tel:${siteConfig.phone.replace(/\s+/g, "")}`;
}
