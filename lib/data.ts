import type { ProjectData } from "@/components/ui/ProjectCard";

// PLACEHOLDER: Replace with your real case studies
export const portfolioProjects: ProjectData[] = [
  {
    id: "snug-n-play",
    title: "Snug N' Play",
    category: "Shopify",
    categoryLabel: "E-Commerce • Shopify",
    summary:
      "Warm, conversion-focused Shopify storefront built for effortless mobile shopping.",
    problem:
      "// PLACEHOLDER: The brand needed a cohesive online store that balanced playful product storytelling with fast mobile checkout.",
    solution:
      "// PLACEHOLDER: Designed a custom Shopify theme structure with clear collection filtering, bundle upsells, and streamlined cart drawer.",
    tools: ["Shopify", "Liquid", "Figma", "Meta Ads"],
    result: "// PLACEHOLDER: Faster mobile browsing and a cleaner checkout flow.",
  },
  {
    id: "metro-group",
    title: "Metro Group of Industries",
    category: "Websites",
    categoryLabel: "Corporate Website • WordPress",
    summary:
      "Structured multi-division corporate website built for clarity and fast loading.",
    problem:
      "// PLACEHOLDER: Multiple industrial divisions lacked a unified digital home for B2B partners and inquiries.",
    solution:
      "// PLACEHOLDER: Built a clean WordPress architecture with division landing pages, spec sheets, and direct inquiry routing.",
    tools: ["WordPress", "Custom CSS", "Figma", "SEO"],
    result: "// PLACEHOLDER: Clearer B2B presentation and streamlined lead capture.",
  },
  {
    id: "urban-arc",
    title: "Urban Arc Properties",
    category: "Websites",
    categoryLabel: "Real Estate • 3D House Tour",
    summary:
      "Modern property showcase featuring interactive 3D house tours and direct buyer inquiries.",
    problem:
      "// PLACEHOLDER: Prospective buyers needed to explore floor plans and spaces remotely before booking a site visit.",
    solution:
      "// PLACEHOLDER: Crafted an editorial property showcase integrating 3D virtual tours with WhatsApp-connected lead forms.",
    tools: ["Next.js", "Tailwind CSS", "3D Embed", "WhatsApp API"],
    result: "// PLACEHOLDER: Higher-intent property inquiries from remote buyers.",
  },
  {
    id: "nexis-crm-portal",
    title: "Client Ops Dashboard",
    category: "Web Apps",
    categoryLabel: "Web Application • Next.js",
    summary:
      "// PLACEHOLDER: Custom internal web app for tracking client milestones and automated notifications.",
    problem:
      "// PLACEHOLDER: Teams were juggling spreadsheets and manual WhatsApp updates across active projects.",
    solution:
      "// PLACEHOLDER: Built a Next.js web application with role-based views and n8n webhook triggers.",
    tools: ["Next.js", "React", "TypeScript", "n8n"],
    result: "// PLACEHOLDER: Single source of truth for project status and handoffs.",
  },
  {
    id: "kora-apparel",
    title: "Kora Minimal Apparel",
    category: "Shopify",
    categoryLabel: "Fashion • Shopify",
    summary:
      "// PLACEHOLDER: Editorial lookbook and high-speed Shopify storefront for a clothing label.",
    problem:
      "// PLACEHOLDER: Existing template felt generic and failed to highlight fabric details on mobile.",
    solution:
      "// PLACEHOLDER: Built a minimal editorial layout with quick-size selection and automated WhatsApp order updates.",
    tools: ["Shopify", "Figma", "WhatsApp API"],
    result: "// PLACEHOLDER: Cleaner brand presentation and smoother product discovery.",
  },
  {
    id: "pulse-booking",
    title: "Studio Booking Engine",
    category: "Web Apps",
    categoryLabel: "SaaS Tool • React",
    summary:
      "// PLACEHOLDER: Lightweight booking and calendar sync web app for service businesses.",
    problem:
      "// PLACEHOLDER: Manual appointment scheduling led to missed messages and double bookings.",
    solution:
      "// PLACEHOLDER: Created a clean booking interface connected to automated email and WhatsApp reminders.",
    tools: ["React", "Next.js", "Zapier", "Tailwind CSS"],
    result: "// PLACEHOLDER: Automated confirmations without manual back-and-forth.",
  },
];

// PLACEHOLDER: Replace with real agency metrics when ready
export const placeholderStats = [
  { value: 25, suffix: "+", label: "Projects Delivered (Placeholder)" },
  { value: 7, suffix: "", label: "Core Disciplines Under One Roof" },
  { value: 24, suffix: "/7", label: "AI Support Uptime (Placeholder)" },
  { value: 100, suffix: "%", label: "Direct WhatsApp Communication" },
];

// PLACEHOLDER: Replace with real client quotes when available
export const placeholderTestimonials = [
  {
    quote:
      "// PLACEHOLDER: Having design, development, and automation handled by one team saved us weeks of coordination.",
    author: "Client Name (Placeholder)",
    role: "Founder, E-Commerce Brand",
  },
  {
    quote:
      "// PLACEHOLDER: Clear updates on WhatsApp, clean code, and our new store launched right on schedule.",
    author: "Client Name (Placeholder)",
    role: "Director, Services Company",
  },
  {
    quote:
      "// PLACEHOLDER: The AI WhatsApp workflow handles our routine customer questions automatically every day.",
    author: "Client Name (Placeholder)",
    role: "Operations Lead, Retail Brand",
  },
];

// PLACEHOLDER: Replace with real team member names and photos
export const teamMembers = [
  {
    name: "Member Name (Placeholder)",
    role: "Lead Developer",
    bio: "// PLACEHOLDER: Builds fast Next.js websites, web applications, and custom Shopify storefronts.",
  },
  {
    name: "Member Name (Placeholder)",
    role: "Brand & UI Designer",
    bio: "// PLACEHOLDER: Crafts clean visual systems, brand identities, and high-converting layouts.",
  },
  {
    name: "Member Name (Placeholder)",
    role: "Video Editor & Creative",
    bio: "// PLACEHOLDER: Edits short-form reels, product ads, and brand stories built for attention.",
  },
];

// PLACEHOLDER: Adjust FAQ copy as needed
export const homeFaqs = [
  {
    id: "timeline",
    question: "How long does a typical project take?",
    answer:
      "// PLACEHOLDER: Timelines depend on scope. A focused website or Shopify store typically takes a few weeks from discovery to launch, while custom web apps or multi-step AI automations take longer.",
  },
  {
    id: "international",
    question: "Do you work with international clients?",
    answer:
      "// PLACEHOLDER: Yes. We work with businesses globally and align our calls and updates to your time zone via WhatsApp and email.",
  },
  {
    id: "platforms",
    question: "Which platforms and tools do you build on?",
    answer:
      "// PLACEHOLDER: We build with Next.js, React, WordPress, and Shopify, and automate workflows using n8n, Zapier, and the WhatsApp API.",
  },
  {
    id: "support",
    question: "Do you provide support after launch?",
    answer:
      "// PLACEHOLDER: Yes. Every project includes a clean handover, and we remain available for ongoing updates, creative assets, and maintenance.",
  },
  {
    id: "payment",
    question: "How does payment work?",
    answer:
      "// PLACEHOLDER: Projects are structured around clear milestones — an initial deposit to begin work, followed by milestone or completion payments upon review.",
  },
];
