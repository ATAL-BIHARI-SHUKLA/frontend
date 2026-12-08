export interface UtmParameters {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  utm_id: string;
  fbclid: string;
  gclid: string;
}

export function getUtmParameters(): UtmParameters {
  if (typeof window === "undefined") {
    return {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      utm_term: "",
      utm_id: "",
      fbclid: "",
      gclid: "",
    };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",
    utm_id: params.get("utm_id") || "",
    fbclid: params.get("fbclid") || "",
    gclid: params.get("gclid") || "",
  };
}

export function detectRegistrationSource(): string {
  if (typeof window === "undefined") return "website";
  const utm = getUtmParameters();
  if (utm.utm_source) return utm.utm_source;
  if (utm.fbclid) return "facebook";
  if (utm.gclid) return "google";
  if (document.referrer) {
    try {
      return new URL(document.referrer).hostname;
    } catch {
      return "website";
    }
  }
  return "website";
}
