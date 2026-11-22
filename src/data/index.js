// ─── Soldumb Brand Data ───────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Problems", href: "#problems" },
  { label: "Packages", href: "#packages" },
  { label: "Process", href: "#process" },
  { label: "Business Profile", href: "#business-profile" },
  { label: "FAQ", href: "#faq" },
];

export const PROBLEMS = [
  {
    id: "no-website",
    icon: "Globe",
    title: "No Website or Outdated Design",
    description:
      "Many clinics still run on sites built in 2012 — or have no website at all. Non-mobile-friendly layouts lose patients before they even read your services.",
    highlight: "72% of patients research a clinic online before visiting",
  },
  {
    id: "google-visibility",
    icon: "Search",
    title: "Weak Google Search & Incomplete GBP",
    description:
      `An incomplete Google Business Profile means your clinic doesn't appear when nearby patients search "dentist near me" or "best dental clinic in Bengaluru."`,
    highlight: "Clinics with optimised GBP get 7× more clicks",
  },
  {
    id: "no-booking",
    icon: "CalendarX",
    title: "No Online Appointment or WhatsApp Flow",
    description:
      "Patients drop off when they can't book easily. Repetitive calls asking for timings, pricing, and treatments waste your staff's time and lose walk-in intent.",
    highlight: "60%+ of appointment intent happens after clinic hours",
  },
  {
    id: "unclear-info",
    icon: "UserX",
    title: "Unclear Doctors, Treatments & Facilities",
    description:
      "Patients choose clinics where they can see the doctor's credentials, treatment details, and clean facility photos. Without this, trust evaporates before they call.",
    highlight: "Doctor profiles increase enquiry conversion by 3×",
  },
];

export const PACKAGES = [
  {
    id: "starter",
    name: "Starter Website",
    price: "₹15,000 – ₹20,000",
    badge: null,
    badgeColor: null,
    tagline: "For clinics without a website",
    color: "slate",
    accentColor: "teal",
    features: [
      "Professional mobile-responsive design",
      "Home, About Clinic, Treatments & Services pages",
      "Doctor Profiles page",
      "Contact page with Google Maps integration",
      "WhatsApp enquiry button",
      "Contact form",
      "Basic SEO setup",
    ],
    cta: "Get Started",
  },
  {
    id: "growth",
    name: "Growth Website",
    price: "₹30,000 – ₹45,000",
    badge: "Most Popular",
    badgeColor: "emerald",
    tagline: "Everything in Starter, plus growth tools",
    color: "emerald",
    accentColor: "emerald",
    features: [
      "Everything in Starter Website",
      "Online appointment request system",
      "Google Business Profile optimisation",
      "Local SEO setup",
      "Patient testimonials section",
      "Clinic image gallery",
      "Treatment-specific landing pages",
      "Google Analytics & Search Console",
      "Website performance optimisation",
      "Basic enquiry tracking",
      "Google Reviews integration",
    ],
    cta: "Start Growing",
  },
  {
    id: "premium",
    name: "Premium Digital Growth",
    price: "₹60,000 – ₹1,00,000+",
    badge: "Enterprise",
    badgeColor: "violet",
    tagline: "For established & multi-speciality clinics",
    color: "violet",
    accentColor: "violet",
    features: [
      "Custom-designed website",
      "Advanced appointment booking",
      "Multiple doctor profiles",
      "Individual treatment pages",
      "Blog / educational content management",
      "CRM integration",
      "Lead tracking dashboard",
      "AI-powered website chatbot",
      "Advanced SEO & conversion tracking",
      "Analytics & reporting suite",
      "Custom integrations (proposal-based)",
    ],
    cta: "Book a Call",
    note: "Final pricing based on scope & requirements",
  },
];

export const MAINTENANCE_PLANS = [
  {
    id: "basic",
    name: "Basic Maintenance",
    price: "₹1,500 – ₹2,000",
    period: "/ month",
    features: [
      "Website hosting coordination",
      "Regular backups",
      "Security updates",
      "Content changes (up to 2/month)",
      "Technical support",
    ],
  },
  {
    id: "seo",
    name: "Website + SEO Support",
    price: "₹3,000 – ₹5,000",
    period: "/ month",
    features: [
      "Everything in Basic Maintenance",
      "SEO monitoring & reporting",
      "Google Business Profile updates",
      "Monthly performance reports",
      "Website speed monitoring",
    ],
  },
  {
    id: "advanced",
    name: "Advanced Digital Growth",
    price: "₹6,000 – ₹10,000",
    period: "/ month",
    features: [
      "Everything in SEO Support",
      "Advanced analytics & tracking",
      "Conversion rate monitoring",
      "Lead tracking dashboard updates",
      "Priority support & consulting",
      "Quarterly strategy review",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Research & Identify Problems",
    description:
      "We audit your current online presence — website, GBP, local search rankings, and competitor positioning — before we ever pitch anything.",
    icon: "Microscope",
  },
  {
    step: "02",
    title: "15–20 Min Discovery Call",
    description:
      "A short, no-pressure conversation to understand your clinic's goals, patient segments, and what's currently not working online.",
    icon: "PhoneCall",
  },
  {
    step: "03",
    title: "Customised Proposal",
    description:
      "You receive a written proposal with clear scope, deliverables, timeline, and pricing — no vague promises, no surprise add-ons.",
    icon: "FileText",
  },
  {
    step: "04",
    title: "Build & Preview",
    description:
      "We design and develop your site. You review and approve the design before we write a single line of production code.",
    icon: "Monitor",
  },
  {
    step: "05",
    title: "Launch & Monthly Care",
    description:
      "We handle the go-live and transition into ongoing maintenance so you stay optimised, secure, and improving month over month.",
    icon: "Rocket",
  },
];

export const PAYMENT_STRUCTURE = [
  { label: "50% Advance", description: "To begin work and lock in your slot", percent: 50, color: "teal" },
  { label: "30% After Design Approval", description: "Once you've reviewed and approved the full design", percent: 30, color: "emerald" },
  { label: "20% Before Final Launch", description: "Before we publish your site live", percent: 20, color: "violet" },
];

export const JOURNEY_STEPS = [
  { step: 1, label: "Local Google Search", icon: "Search", detail: "Patient searches 'dentist near me' or specific treatment" },
  { step: 2, label: "Finds Your Clinic", icon: "MapPin", detail: "Your GBP & website appear in top local results" },
  { step: 3, label: "Browses Website", icon: "Globe", detail: "Checks doctor profiles, treatments, and clinic photos" },
  { step: 4, label: "Builds Trust", icon: "ShieldCheck", detail: "Reads reviews, sees credentials, feels confident" },
  { step: 5, label: "Sends Enquiry", icon: "MessageCircle", detail: "Books via form or pings on WhatsApp — anytime" },
  { step: 6, label: "Clinic Follow-Up", icon: "PhoneCall", detail: "You call back with context — high-intent, warm lead" },
];

export const HEALTHCARE_EXPANSION = [
  { name: "Dermatology Clinics", icon: "Stethoscope" },
  { name: "Physiotherapy Centres", icon: "Activity" },
  { name: "Eye Hospitals", icon: "Eye" },
  { name: "Diagnostic Laboratories", icon: "FlaskConical" },
  { name: "Orthopaedic Clinics", icon: "Bone" },
  { name: "Small Hospitals", icon: "Building2" },
  { name: "Veterinary Clinics", icon: "PawPrint" },
];

export const ETHICAL_STANDARDS = [
  "Written agreements with clear scope boundaries for every project",
  "Transparent domain & hosting ownership — always in the client's name",
  "Permission obtained before using clinic photos or patient testimonials",
  "Patient privacy protection — no data shared without consent",
  "No unsupported medical claims made in any content we produce",
  "Honest timelines and no promises of artificial rankings or fixed patient counts",
];

export const REVENUE_SNAPSHOT = [
  { clients: 2, projectRevenue: 70000, monthlyRevenue: 6000 },
  { clients: 5, projectRevenue: 175000, monthlyRevenue: 15000 },
  { clients: 10, projectRevenue: 350000, monthlyRevenue: 30000 },
  { clients: 20, projectRevenue: 700000, monthlyRevenue: 60000 },
];

export const FAQS = [
  {
    q: "Does my clinic need a full website right away?",
    a: "Not necessarily. During the discovery call, we'll understand your current situation. If you have no online presence at all, even a basic Starter Website makes a significant difference. We'll recommend what genuinely makes sense for your stage — not the most expensive package.",
  },
  {
    q: "How does the 15-minute discovery call work?",
    a: "It's a short, no-obligation video or phone call where we ask about your clinic, current website or online presence, and your goals. We don't pitch packages on the call — we listen first. You'll receive a written proposal afterward.",
  },
  {
    q: "What's the difference between a one-time package and monthly maintenance?",
    a: "The one-time package covers design, development, and launch of your website. Monthly maintenance keeps it running — hosting coordination, backups, content updates, SEO monitoring, and support. You can opt in or out of maintenance anytime after launch.",
  },
  {
    q: "What are the payment milestones?",
    a: "50% advance to begin work, 30% after you approve the final design, and 20% just before we publish your site live. All milestones are clearly defined in your written agreement.",
  },
  {
    q: "Who owns the domain and website?",
    a: "You do — always. Domain registration and hosting accounts are set up in your name. We only manage them on your behalf. If you ever stop working with us, you retain full access and ownership.",
  },
  {
    q: "Will you guarantee a certain number of new patients?",
    a: "No — and we'll never make that claim. We build the digital infrastructure that makes your clinic findable, trustworthy, and easy to contact. The actual patient volume depends on many factors beyond our control. We promise quality work, ethical practices, and transparent reporting.",
  },
  {
    q: "Are domain, hosting, and paid tools included in the package price?",
    a: "No. Domain registration, website hosting, premium tool subscriptions, and any ad budgets are separately defined in your proposal. These costs are paid directly by you or billed at cost with no markup.",
  },
  {
    q: "Can I see examples of your work before signing?",
    a: "Absolutely. During or after the discovery call, we'll share relevant case examples or design references. We believe in letting our work speak first.",
  },
];

export const DENTAL_SEGMENTS = [
  "Independent dental clinics",
  "Solo dentists / single-practitioner setups",
  "Multi-speciality dental clinics",
  "Small dental hospitals",
  "New clinics seeking their first online presence",
  "Clinics with outdated sites or weak online enquiry flow",
];
