import {
  LuBadgeCheck,
  LuBuilding2,
  LuChartColumn,
  LuChartLine,
  LuClipboardList,
  LuFactory,
  LuFileText,
  LuGauge,
  LuHandshake,
  LuLifeBuoy,
  LuListChecks,
  LuMapPin,
  LuMessageCircle,
  LuPackage,
  LuRefreshCw,
  LuScale,
  LuSearch,
  LuShip,
  LuSignature,
  LuTag,
  LuUserCog,
  LuWarehouse,
} from "react-icons/lu";
import { SiGooglesheets, SiNotion, SiWechat, SiWhatsapp } from "react-icons/si";
import type { ServicePage } from ".";

export const sourceServices: ServicePage[] = [
  {
    slug: "product-sourcing",
    title: "Product Sourcing",
    group: "Source",
    meta: {
      title: "Product Sourcing",
      description:
        "Product sourcing by QuiteSolution — find, verify and negotiate with trusted manufacturers in China, South Korea and Bangladesh.",
    },
    hero: {
      title: "Find the right manufacturer",
      highlight: "at the right price.",
      description:
        "We find, vet and negotiate with trusted suppliers in China, South Korea and Bangladesh, so you get quality products with less risk.",
      highlights: ["Verified suppliers", "Price negotiation", "Samples & QC", "China, Korea & Bangladesh"],
    },
    offerings: {
      heading: { main: "Sourcing made simple,", muted: "from search to shipment." },
      description: "We act as your team on the ground, so you can buy with confidence.",
      items: [
        { title: "Supplier search", description: "Find manufacturers that match your product and budget.", icon: LuSearch },
        { title: "Supplier verification", description: "Factory checks, licences and background reviews.", icon: LuBadgeCheck },
        { title: "Price negotiation", description: "Better prices, terms and order quantities.", icon: LuHandshake },
        { title: "Samples", description: "Collect and check samples before you order.", icon: LuPackage },
        { title: "Private label & OEM", description: "Custom products and packaging with your brand.", icon: LuTag },
        { title: "Order follow-up", description: "Production updates until your goods are ready.", icon: LuClipboardList },
      ],
    },
    included: {
      heading: { main: "Every sourcing project includes", muted: "protection for your money." },
      items: [
        { title: "Product brief", description: "Clear specs so suppliers quote accurately.", icon: LuFileText },
        { title: "Supplier shortlist", description: "Compared options, not just one quote.", icon: LuListChecks },
        { title: "Factory verification", description: "We check the supplier is real and capable.", icon: LuBuilding2 },
        { title: "Price comparison", description: "Side-by-side quotes and terms.", icon: LuScale },
        { title: "Sample review", description: "We check quality before mass production.", icon: LuPackage },
        { title: "Contract support", description: "Clear terms on quality, price and delivery.", icon: LuSignature },
        { title: "Production updates", description: "Regular updates during manufacturing.", icon: LuMessageCircle },
        { title: "Shipping coordination", description: "Delivery arranged to your door or warehouse.", icon: LuShip },
      ],
    },
    process: [
      {
        title: "Brief",
        description: "Tell us what you need: the product, quality, budget and quantity.",
        deliverables: ["Product specs", "Budget", "Quantities"],
      },
      {
        title: "Search & vet",
        description: "We find and verify suppliers, then collect quotes.",
        deliverables: ["Shortlist", "Verification", "Quotes"],
      },
      {
        title: "Sample & negotiate",
        description: "We check samples, negotiate terms and agree the order.",
        deliverables: ["Samples", "Negotiation", "Contract"],
      },
      {
        title: "Produce & ship",
        description: "We follow production, inspect the goods and arrange shipping.",
        deliverables: ["Production updates", "Quality check", "Shipping"],
      },
    ],
    stack: {
      eyebrow: "Our sourcing countries",
      title: "Where we source from.",
      items: [
        { name: "China", icon: LuMapPin },
        { name: "South Korea", icon: LuMapPin },
        { name: "Bangladesh", icon: LuMapPin },
      ],
    },
    faqs: [
      {
        question: "Which countries do you source from?",
        answer: "We source from China, South Korea and Bangladesh, where we have experience and supplier networks.",
      },
      {
        question: "What kinds of products can you source?",
        answer:
          "Electronics and gadgets, clothing and textiles, home goods, packaging, beauty products and more. Tell us what you need and we'll confirm whether we can help.",
      },
      {
        question: "How do you check that a supplier is real?",
        answer:
          "We verify business licences, check the factory's capabilities and history, and review samples before any order.",
      },
      {
        question: "Is there a minimum order quantity?",
        answer:
          "It depends on the supplier and product. We negotiate quantities that fit your budget and can look for suppliers with lower minimums.",
      },
      {
        question: "Do you handle shipping?",
        answer:
          "Yes. We coordinate shipping with freight partners to deliver to your door or warehouse. Our Supplier Management service covers full logistics support.",
      },
      {
        question: "How do you charge for sourcing?",
        answer:
          "It depends on the project — usually a service fee or a percentage of the order. We agree it clearly before we start.",
      },
    ],
    related: ["Supplier Management", "Graphic Design", "Digital Marketing", "Web Design & Development"],
  },
  {
    slug: "supplier-management",
    title: "Supplier Management",
    group: "Source",
    meta: {
      title: "Supplier Management",
      description:
        "Supplier management by QuiteSolution — quality inspections, production follow-up, logistics, warehousing and fulfilment.",
    },
    hero: {
      title: "Reliable suppliers,",
      highlight: "on-time deliveries.",
      description:
        "Quality checks, logistics and fulfilment handled for you — so every order arrives as agreed.",
      highlights: ["Quality inspections", "Logistics", "Fulfilment", "Ongoing management"],
    },
    offerings: {
      heading: { main: "Everything after the order,", muted: "taken care of." },
      description: "We manage your suppliers day to day, so you can focus on selling.",
      items: [
        { title: "Quality inspections", description: "Checks before, during and after production.", icon: LuBadgeCheck },
        { title: "Production monitoring", description: "Regular updates, so there are no surprises.", icon: LuFactory },
        { title: "Logistics & shipping", description: "Sea, air and courier, arranged and tracked.", icon: LuShip },
        { title: "Shipping documents", description: "Help with paperwork for smooth customs clearance.", icon: LuFileText },
        { title: "Warehousing & fulfilment", description: "Storage, packing and delivery to your customers.", icon: LuWarehouse },
        { title: "Supplier relationships", description: "Ongoing negotiation, reviews and backup suppliers.", icon: LuHandshake },
      ],
    },
    included: {
      heading: { main: "Every account includes", muted: "one point of contact." },
      items: [
        { title: "Dedicated manager", description: "One person who knows your orders.", icon: LuUserCog },
        { title: "Inspection reports", description: "Photos and findings from every check.", icon: LuFileText },
        { title: "Order tracking", description: "Know where every shipment is.", icon: LuMapPin },
        { title: "Supplier scorecards", description: "Quality, price and delivery rated over time.", icon: LuChartColumn },
        { title: "Problem solving", description: "We handle delays and defects with the supplier.", icon: LuLifeBuoy },
        { title: "Cost control", description: "We keep an eye on prices and shipping costs.", icon: LuGauge },
        { title: "Backup suppliers", description: "Alternatives ready if a supplier falls short.", icon: LuRefreshCw },
        { title: "Regular reports", description: "Clear updates on every order.", icon: LuChartLine },
      ],
    },
    process: [
      {
        title: "Onboard",
        description: "We learn your products, your suppliers and your current problems.",
        deliverables: ["Supplier list", "Order history", "Goals"],
      },
      {
        title: "Plan",
        description: "We set quality standards, inspection points and shipping plans.",
        deliverables: ["QC standards", "Logistics plan", "Timelines"],
      },
      {
        title: "Manage",
        description: "We inspect, follow production and arrange delivery for each order.",
        deliverables: ["Inspections", "Production updates", "Shipping"],
      },
      {
        title: "Review & improve",
        description: "We report regularly and improve quality, costs and delivery times.",
        deliverables: ["Reports", "Scorecards", "Savings"],
      },
    ],
    stack: {
      eyebrow: "Staying in touch",
      title: "How we keep you updated.",
      items: [
        { name: "WhatsApp", icon: SiWhatsapp },
        { name: "WeChat", icon: SiWechat },
        { name: "Email" },
        { name: "Google Sheets", icon: SiGooglesheets },
        { name: "Notion", icon: SiNotion },
      ],
    },
    faqs: [
      {
        question: "What is supplier management?",
        answer:
          "It's everything after you choose a supplier: quality checks, production follow-up, shipping and keeping the relationship working well over time.",
      },
      {
        question: "When do you inspect the goods?",
        answer:
          "We can inspect before production, during production and before shipment. Most clients choose at least a pre-shipment inspection.",
      },
      {
        question: "What happens if products are faulty?",
        answer:
          "We document the issues, work with the supplier on fixes, replacements or refunds, and hold shipments that don't meet the standard.",
      },
      {
        question: "Can you manage suppliers we already use?",
        answer: "Yes. We can manage your existing suppliers as well as the ones we find for you.",
      },
      {
        question: "Do you offer warehousing and fulfilment?",
        answer: "Yes. We arrange storage, packing and delivery through our logistics partners.",
      },
      {
        question: "How will I get updates?",
        answer:
          "You get regular updates with photos and reports through your preferred channel, such as email or WhatsApp.",
      },
    ],
    related: ["Product Sourcing", "Digital Marketing", "Graphic Design", "Software Development"],
  },
];
