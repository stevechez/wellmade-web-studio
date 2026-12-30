const choices = {
  "New Website": {
    services: [
      "New 5–7 page local business website ($895)",
      "Website redesign / modernization",
      "New site + Optional Care Plan ($79/mo)",
      "Single-page landing site",
      "Not sure yet — recommend the best fit",
    ],
    budgets: [
      "Flat $895 (Standard 5–7 page build)",
      "$895 + $79/mo Optional Care Plan",
      "Custom / larger scope ($1,200+)",
      "Not sure yet",
    ],
  },
  "Website Fix": {
    services: [
      "Mobile layout & responsive repair",
      "Header, navigation, or contact form fix",
      "Speed & Core Web Vitals cleanup",
      "Content, copy, or design refresh",
      "Other bug or small website change",
    ],
    budgets: [
      "$79–$149 (Mobile layout repair)",
      "$99–$199 (Header, nav, or form fix)",
      "$149–$299 (Speed & Core Web Vitals)",
      "$129–$249 (Content & design refresh)",
      "Not sure yet — quote me fixed",
    ],
  },
};
// The homepage collects business industry and timeline; the dedicated quote
// page instead collects project-specific service need and has no timeline.
const homepageIndustries = [
  "Home Services (HVAC, Plumbing, Electrical)",
  "Contracting / Roofing / Landscaping",
  "Medical / Dental / Wellness",
  "Auto Repair / Detailing",
  "Professional Services (Law, Accounting)",
  "Other Local Business",
];
const homepageBudgets = {
  "New Website": [
    "Flat $895 (Standard 5–7 page site)",
    "$895 + Optional Care Plan ($79/mo)",
    "Custom / Larger scope ($1,200+)",
    "Not sure yet",
  ],
  "Website Fix": [
    "$79–$149 (Mobile layout repair)",
    "$99–$199 (Header, nav, or form fix)",
    "$149–$299 (Speed & Core Web Vitals)",
    "Not sure yet",
  ],
};
const homepageTimelines = [
  "ASAP (This week)",
  "Within 2–4 weeks",
  "Flexible / Exploring",
];
const limits = {
  refId: 7,
  projectType: 16,
  name: 100,
  email: 254,
  url: 2048,
  industry: 100,
  budget: 100,
  details: 1000,
  timeline: 32,
};
const bodyLimit = 16384;

function reply(status, data, headers = {}) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

async function readBody(request) {
  if (Number(request.headers.get("Content-Length")) > bodyLimit)
    return { oversized: true };
  const reader = request.body?.getReader();
  if (!reader) return {};
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > bodyLimit) {
        void reader.cancel().catch(() => {});
        return { oversized: true };
      }
      text += decoder.decode(value, { stream: true });
    }
    return { data: JSON.parse(text + decoder.decode()) };
  } finally {
    reader.releaseLock();
  }
}

function valid(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  if (Object.keys(data).some((key) => !Object.hasOwn(limits, key)))
    return false;
  for (const [key, max] of Object.entries(limits)) {
    if (key === "url" && data.url === undefined) data.url = "";
    if (key === "timeline" && !Object.hasOwn(data, key)) continue;
    const value = data[key];
    if (typeof value !== "string" || value.length > max) return false;
    const controls =
      key === "details"
        ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/
        : /[\x00-\x1f\x7f]/;
    if (controls.test(value)) return false;
    data[key] = value.trim();
  }
  if (
    !/^WM-[0-9]{4}$/.test(data.refId) ||
    data.name.length < 2 ||
    data.details.length < 10
  )
    return false;
  if (
    !/^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(
      data.email,
    )
  )
    return false;
  if (!Object.hasOwn(choices, data.projectType)) return false;
  if (Object.hasOwn(data, "timeline")) {
    if (
      !homepageIndustries.includes(data.industry) ||
      !homepageBudgets[data.projectType].includes(data.budget) ||
      !homepageTimelines.includes(data.timeline)
    ) return false;
  } else {
    const { services, budgets } = choices[data.projectType];
    if (!services.includes(data.industry) || !budgets.includes(data.budget))
      return false;
  }
  if (data.url) {
    const url = URL.canParse(data.url) && new URL(data.url);
    if (
      !url ||
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return false;
  }
  return true;
}

// Best-effort per Cloudflare isolate. A zone-level rule is needed across isolates.
const attempts = new Map();
let windowEnds = 0;
function rateLimited(ip) {
  if (Date.now() >= windowEnds) {
    attempts.clear();
    windowEnds = Date.now() + 60000;
  }
  const count = attempts.get(ip) || 0;
  if (count >= 10 || (!count && attempts.size >= 2048)) return true;
  attempts.set(ip, count + 1);
  return false;
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST")
    return reply(405, { error: "Use POST." }, { Allow: "POST" });
  const origin = request.headers.get("Origin");
  if (
    (origin !== null && origin !== new URL(request.url).origin) ||
    ["cross-site", "same-site"].includes(request.headers.get("Sec-Fetch-Site"))
  ) {
    return reply(403, { error: "Submit from the Wellmade website." });
  }
  if (
    request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  ) {
    return reply(415, { error: "Expected JSON." });
  }
  let data;
  try {
    const body = await readBody(request);
    if (body.oversized) return reply(413, { error: "Request too large." });
    data = body.data;
  } catch {
    return reply(400, { error: "Invalid request." });
  }
  if (!valid(data))
    return reply(400, { error: "Check the quote details and try again." });
  if (!env.RESEND_API_KEY || !env.FROM_EMAIL || !env.TO_EMAIL)
    return reply(503, { error: "Quote service unavailable." });
  if (rateLimited(request.headers.get("CF-Connecting-IP") || "local")) {
    return reply(
      429,
      { error: "Please try again shortly." },
      {
        "Retry-After": String(Math.ceil((windowEnds - Date.now()) / 1000) || 1),
      },
    );
  }

  // A plain text message keeps user input out of HTML and message headers.
  const message = {
    from: env.FROM_EMAIL,
    to: [env.TO_EMAIL],
    reply_to: data.email,
    subject: `[Wellmade] ${data.projectType} — ${data.refId}`,
    text: [
      "New Wellmade Web Studio Inquiry",
      `Ref: ${data.refId}`,
      `Type: ${data.projectType}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Website URL: ${data.url || "None provided"}`,
      `Industry / Service: ${data.industry}`,
      `Budget: ${data.budget}`,
      ...(data.timeline ? [`Timeline: ${data.timeline}`] : []),
      "",
      "Project Details:",
      data.details,
    ].join("\n"),
  };
  try {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(JSON.stringify(message)),
    );
    const key = Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `wellmade/${key}`,
      },
      body: JSON.stringify(message),
    });
    if (response.ok) {
      const receipt = await response.json();
      if (typeof receipt?.id === "string" && receipt.id.trim())
        return reply(200, { success: true });
    }
  } catch {
    // Transport errors and unreadable provider responses use the same safe reply.
  }
  return reply(502, {
    error: "We could not confirm your request. Please try again.",
  });
}
