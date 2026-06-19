const ANALYTICS_SCRIPT_ID = "umami-analytics";

function isUsableAnalyticsValue(value: string | undefined) {
  return Boolean(value && !value.includes("%VITE_"));
}

export function initAnalytics() {
  const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
  const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;

  if (!isUsableAnalyticsValue(endpoint) || !isUsableAnalyticsValue(websiteId)) {
    return;
  }

  if (document.getElementById(ANALYTICS_SCRIPT_ID)) {
    return;
  }

  const script = document.createElement("script");
  script.id = ANALYTICS_SCRIPT_ID;
  script.defer = true;
  script.src = `${endpoint.replace(/\/+$/, "")}/umami`;
  script.setAttribute("data-website-id", websiteId);
  document.head.appendChild(script);
}
