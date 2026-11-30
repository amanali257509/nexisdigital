export const siteConfig = {
  name: "Nexis Digital",
  tagline: "Digital Agency • Design, Code & AI Automation",
  description:
    "Nexis Digital is a full-service team for websites, Shopify stores, web apps, graphic design, video editing and AI automation. One team, from idea to launch.",
  url: "https://nexisdigital.agency",
  contact: {
    whatsapp: "https://wa.link/dpij8e",
    email: "adminnexisdigital@gmail.com",
    emailHref: "mailto:adminnexisdigital@gmail.com",
    phoneDisplay: "03392756456",
    phoneHref: "tel:+923392756456",
    // PLACEHOLDER: Update location details as needed
    location: "Karachi, Pakistan • Working Worldwide",
  },
  social: {
    instagram: "https://www.instagram.com/nexisdigital.agency/",
    facebook: "https://facebook.com/61596956793561",
    whatsapp: "https://wa.link/dpij8e",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact Us", href: "/contact" },
  ],
  serviceLinks: [
    { label: "Web Development", href: "/services#web-development" },
    { label: "Shopify Stores", href: "/services#shopify-stores" },
    { label: "Web Applications", href: "/services#web-applications" },
    { label: "Graphic Design", href: "/services#graphic-design" },
    { label: "Video Editing", href: "/services#video-editing" },
    { label: "AI Automation", href: "/services#ai-automation" },
    { label: "AI Support", href: "/services#ai-support" },
  ],
} as const;
