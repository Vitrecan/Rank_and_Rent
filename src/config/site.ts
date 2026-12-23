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
      title: "Upfront quote before work starts",
      description:
        "We inspect the burst pipe and give you a clear price to approve before any repair begins.",
    },
    {
      title: "Direct phone guidance",
      description:
        "Call us for step-by-step help turning off your water meter and hot water unit while we arrange attendance.",
    },
    {
      title: "Available 24 hours, 7 days",
      description:
        "We take urgent burst pipe calls day and night across Rouse Hill and surrounding suburbs.",
    },
    {
      title: "Clear summary of work",
      description:
        "Once the pipe is repaired and tested, we explain what failed and what was replaced.",
    },
  ],
};

export function getPhoneHref(): string {
  if (siteConfig.phoneHref) {
    return siteConfig.phoneHref;
  }
  return `tel:${siteConfig.phone.replace(/\s+/g, "")}`;
}
