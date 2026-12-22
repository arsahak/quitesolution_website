export const siteConfig = {
  name: "QuiteSolution",
  tagline: "We build what's next",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://quitesolution.com").replace(/\/$/, ""),
  title: "QuiteSolution — Software, AI & Product Development Studio",
  description:
    "QuiteSolution is a software studio that designs, builds, and scales SaaS platforms, AI & RAG-powered products, and web and mobile apps — from first idea to production.",
  keywords: [
    "QuiteSolution",
    "software development company",
    "software agency Bangladesh",
    "SaaS development",
    "AI development",
    "RAG chatbot development",
    "web application development",
    "mobile app development",
    "Next.js development",
    "full-stack development",
  ],
  location: "Dhaka, Bangladesh",
  address: {
    street: "House 154, Road 19, Block K",
    area: "South Banasree, Khilgaon",
    locality: "Rampura",
    city: "Dhaka",
    postalCode: "1219",
    country: "Bangladesh",
    countryCode: "BD",
  },
  // Placeholder until the Beijing office's real address is confirmed: shown in the footer only.
  chinaAddress: {
    street: "Jianguomen Outer Street",
    area: "Chaoyang District",
    city: "Beijing",
    postalCode: "100020",
    country: "China",
    countryCode: "CN",
  },
  email: "info@quitesolution.com",
  // Also the WhatsApp number.
  phone: "+8801327212000",
  phoneDisplay: "+880 1327 212000",
  socials: {
    linkedin: "https://www.linkedin.com/company/quitesolution",
    facebook: "https://www.facebook.com/quitesolution",
    instagram: "https://www.instagram.com/quitesolution",
  },
};
