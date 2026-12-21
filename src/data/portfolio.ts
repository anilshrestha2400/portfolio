import type {
  Project,
  Experience,
  SkillGroup,
  Stat,
  Education,
  Principle,
  ContactInfo,
  PersonalInfo,
} from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Anil Shrestha",
  title: "Full Stack Developer",
  headline: "I build fast, polished web products — from pixel to production.",
  bio: "Frontend-focused full stack developer with 5+ years of experience in React, Next.js, TypeScript and Node.js. I currently build product UI for a US-based team at A5 SYNC, and I care about performance, accessibility and clean, maintainable code.",
  location: "Bhaktapur, Nepal",
  availability: "Open to freelance and full-time remote roles",
  resume: "/resume.pdf",
};

export const contactInfo: ContactInfo = {
  email: "anilcrest2400@gmail.com",
  phone: "9845508943",
  location: "Naya-Thimi, Bhaktapur",
  linkedin: "https://www.linkedin.com/in/anil-shrestha-9077471a7/",
  github: "https://github.com/anilshrestha2400",
  website: "https://anilshrestha.dev",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "HTML", "CSS / Sass", "SQL"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Framer Motion",
      "Bootstrap",
      "Responsive & accessible UI",
    ],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "Express", "REST APIs", "MySQL", "Payment gateways"],
  },
  {
    title: "AI",
    items: ["OpenAI API", "LLM chat & streaming", "Prompt design"],
  },
  {
    title: "Tools & Workflow",
    items: ["Git & GitHub", "VS Code", "Postman", "Figma", "Vercel", "Agile / Scrum"],
  },
];

export const stats: Stat[] = [
  { value: "5+", label: "years shipping production web apps" },
  { value: "3", label: "product teams, local and US-remote" },
  { value: "18", label: "live products & client sites shipped" },
  { value: "100%", label: "TypeScript on new work" },
];

export const education: Education = {
  degree: "Bachelor of Computer Application (BCA)",
  institution: "Samriddhi College",
  duration: "2018 – 2022",
  location: "Bhaktapur, Nepal",
  description:
    "A four-year programme in computer applications that gave me a solid grounding in programming fundamentals and how real software systems are designed.",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Web Technologies",
    "Software Engineering",
    "System Analysis & Design",
    "Computer Networks & Security",
  ],
};

export const currentlyExploring: string[] = [
  "LLM features with the OpenAI API",
  "React Server Components",
  "Web performance & Core Web Vitals",
  "Design systems",
];

export const principles: Principle[] = [
  {
    title: "Performance first",
    description: "Fast pages, lean bundles and optimised images by default.",
  },
  {
    title: "Accessible by design",
    description: "Semantic HTML, keyboard support and good contrast from day one.",
  },
  {
    title: "Clean, typed code",
    description: "TypeScript, small components and code the next dev can read.",
  },
  {
    title: "Clear communication",
    description: "Async-friendly updates and early demos across time zones.",
  },
];

export const experiences: Experience[] = [
  {
    id: "a5sync",
    company: "A5 SYNC",
    position: "Frontend Developer",
    duration: "March 2025 – Present",
    location: "United States · Remote",
    description: [
      "Building the frontend of Provizo, an AI sales platform for MSPs and IT resellers, including agent-driven flows for quoting, deal registration, payments, procurement and renewals.",
      "Developed the A5 IT website for an enterprise IT reseller serving government and Fortune 500 clients, with category browsing, Apple reseller pages, product search and quote requests.",
      "Built the A5 IT online shop: a 500+ product B2B catalogue with category, brand and condition filters, cart, quote requests and order tracking.",
      "Ship features end to end with a US-based remote team, turning designs into fast, responsive and accessible Next.js interfaces.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],
    projectIds: ["provizo", "a5it", "a5it-shop"],
  },
  {
    id: "freelance",
    company: "Freelance",
    position: "Full Stack Developer",
    duration: "Alongside full-time roles",
    location: "Remote · Clients in Nepal, Qatar & abroad",
    description: [
      "Built SimpleStorage, a self-storage management SaaS with leases, payments, a branded booking website, a tenant app and an AI assistant.",
      "Developed Mobilemandu, an electronics e-commerce store in Nepal with category and brand browsing, vouchers and EMI options.",
      "Built the Tamang Samaj Qatar community platform with membership card tracking, member sign-up, news, events and documents.",
      "Delivered Courier Direct, a courier service platform with real-time tracking, delivery management and customer notifications.",
      "Built Prestige Journal, a bilingual Nepali news portal, the Royal International Overseas site for a foreign employment agency (job listings, applications, English/Korean), and a bilingual site for Campaign for Change Nepal, an intersex rights organisation.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS"],
    projectIds: [
      "simplestorage",
      "mobilemandu",
      "tamang-samaj-qatar",
      "courier-direct",
      "royal-international",
      "prestige-journal",
      "cfc-nepal",
    ],
  },
  {
    id: "reflex-it",
    company: "Reflex IT Solution Pvt. Ltd.",
    position: "Frontend Developer",
    duration: "January 2023 – March 2025",
    location: "Kathmandu, Bagmati, Nepal · On-site",
    description: [
      "Built Esquire, a South African e-commerce platform with product management, cart and payment gateway checkout.",
      "Developed Gahana Stores and Suit Studio Nepal: jewellery and custom-suit storefronts with inventory, size customisation and order management.",
      "Built One Fork, an Australian restaurant site with menus, catering, events and online table reservations.",
      "Built the Kusum Airport Hotel website with a check-in/check-out availability widget, room listings, events and gallery pages.",
      "Built Yamburi, a South African web agency site with service packages, pricing plans, quote requests and PayFast checkout.",
      "Took projects from client requirements through deployment, working closely with designers and backend developers.",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "TypeScript", "MySQL"],
    projectIds: [
      "esquire",
      "gahana-stores",
      "suit-studio-nepal",
      "onefork",
      "kusum-airport-hotel",
      "yamburi",
    ],
  },
  {
    id: "bisava-tech",
    company: "Bisava Technology",
    position: "Frontend Developer",
    duration: "Nov 2021 – December 2022",
    location: "Gairiddhara, Ktm",
    description: [
      "Built the Avani Nepal storefront for a Himalayan skincare brand, with product categories, shop-by-concern filters, cart and customer login.",
      "Developed the Shiva Travels website for a Nepal tour agency, showcasing destinations and services with a responsive, image-led design.",
      "Built responsive pages and reusable UI components with JavaScript, jQuery and Bootstrap.",
      "Worked across the software development lifecycle under senior mentorship, from design hand-off to testing.",
      "Collaborated in an Agile team through peer programming, code reviews and QA.",
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "jQuery", "Bootstrap"],
    projectIds: ["avani-nepal", "shiva-travels"],
  },
];

export const projects: Project[] = [
  {
    id: "provizo",
    title: "Provizo",
    description: "AI sales agents for MSPs and IT resellers",
    longDescription:
      "Sales platform where AI agents handle quoting, deal registration, payments, procurement, client stores and renewals, with live distributor pricing and PSA, distributor and accounting integrations.",
    technologies: ["Next.js", "TypeScript", "AI agents", "MCP"],
    image: "/images/projects/provizo.png",
    liveUrl: "https://provizo.ai/",
    featured: true,
    category: "SaaS",
  },
  {
    id: "simplestorage",
    title: "SimpleStorage",
    description: "Self-storage management SaaS",
    longDescription:
      "All-in-one software for independent self-storage operators: rentals, e-signed leases, invoicing with card/ACH autopay, accounting, a branded booking website, a tenant app and a built-in AI assistant.",
    technologies: ["Next.js", "TypeScript", "SaaS", "AI assistant"],
    image: "/images/projects/simplestorage.png",
    liveUrl: "https://simplestorage.io/",
    featured: true,
    category: "SaaS",
  },
  {
    id: "a5it",
    title: "A5 IT",
    description: "Enterprise IT reseller website",
    longDescription:
      "Corporate site for an IT reseller serving government and Fortune 500 clients: product category browsing, Apple Authorized Reseller pages, product search, quote requests and sales contact flows.",
    technologies: ["Next.js", "TypeScript", "B2B", "Search"],
    image: "/images/projects/a5it.png",
    liveUrl: "https://a5it.com/",
    featured: true,
    category: "E-commerce",
  },
  {
    id: "a5it-shop",
    title: "A5 IT Shop",
    description: "B2B IT product storefront",
    longDescription:
      "Online store with a 500+ product IT catalogue, category, brand and condition filters, cart, quote requests, customer login and order tracking.",
    technologies: ["Next.js", "E-commerce", "Filters & search"],
    image: "/images/projects/a5it-shop.png",
    liveUrl: "https://shop-a5it.a5sync.com/shop",
    featured: true,
    category: "E-commerce",
  },
  {
    id: "mobilemandu",
    title: "Mobilemandu",
    description: "Electronics e-commerce store in Nepal",
    longDescription:
      "Online electronics store with category and brand browsing, vouchers and deals, EMI options and same-day delivery in Kathmandu Valley.",
    technologies: ["E-commerce", "EMI checkout", "Vouchers"],
    image: "/images/projects/mobilemandu.png",
    liveUrl: "https://mobilemandu.com/",
    featured: true,
    category: "E-commerce",
  },
  {
    id: "tamang-samaj-qatar",
    title: "Tamang Samaj Qatar",
    description: "Community organisation platform",
    longDescription:
      "Website for the Nepalese N.R. Tamang Society of Qatar with membership card tracking, member sign-up, blogs, news & events, documents and team pages.",
    technologies: ["Membership", "CMS", "Bilingual content"],
    image: "/images/projects/tamangsamaj.png",
    liveUrl: "https://tamangsamajqatar.com/",
    featured: true,
    category: "Community",
  },
  {
    id: "esquire",
    title: "Esquire",
    description: "Modern e-commerce platform with advanced features",
    longDescription:
      "A comprehensive e-commerce solution built with modern web technologies, featuring user authentication, product management, shopping cart, and payment integration.",
    technologies: ["Next.js", "Pay Gateway"],
    image: "/images/projects/esquire.png",
    liveUrl: "https://www.esquire.co.za/",
    featured: true,
    category: "E-commerce",
  },
  {
    id: "courier-direct",
    title: "Courier Direct",
    description: "Package tracking and delivery management system",
    longDescription:
      "Comprehensive courier service platform with real-time tracking, delivery management, and customer notifications.",
    technologies: ["Next.js", "Node.js"],
    image: "/images/projects/courier.png",
    liveUrl: "https://courierdirect.com/",
    featured: true,
    category: "Logistics",
  },
  {
    id: "royal-international",
    title: "Royal International Overseas",
    description: "Foreign employment agency website",
    longDescription:
      "Website for a Nepal-based foreign employment agency with job listings, online applications, client and certification pages, and English/Korean language switching.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/projects/royal-international.png",
    liveUrl: "https://royalinternationaloverseas.com/",
    featured: true,
    category: "Business",
  },
  {
    id: "prestige-journal",
    title: "Prestige Journal",
    description: "Bilingual Nepali news portal",
    longDescription:
      "News and media portal in Nepali and English with category sections, opinion columns, author profiles, Nepali-calendar dates and live weather.",
    technologies: ["React", "Vite", "TypeScript"],
    image: "/images/projects/prestige-journal.png",
    liveUrl: "https://prestigejournalmedia.com/",
    featured: true,
    category: "Media",
  },
  {
    id: "cfc-nepal",
    title: "Campaign for Change Nepal",
    description: "Intersex rights organisation website",
    longDescription:
      "Bilingual (English/Nepali) website for an intersex rights organisation, with resources, reports, articles, events, team pages and a support/donation flow.",
    technologies: ["PHP", "Bootstrap", "jQuery"],
    image: "/images/projects/cfc-nepal.png",
    liveUrl: "https://intersexnepal.org/",
    featured: true,
    category: "Community",
  },
  {
    id: "onefork",
    title: "One Fork",
    description: "Restaurant website with table reservations",
    longDescription:
      "Website for a restaurant in Berrimah, NT, Australia with menus, catering, events, gallery, blog and an online table reservation form.",
    technologies: ["Next.js", "Reservations"],
    image: "/images/projects/onefork.png",
    liveUrl: "https://onefork.com.au/",
    featured: true,
    category: "Hospitality",
  },
  {
    id: "kusum-airport-hotel",
    title: "Kusum Airport Hotel",
    description: "Hotel website with room booking",
    longDescription:
      "Hotel website with a check-in/check-out availability widget, room listings, events and gallery pages.",
    technologies: ["Hotel booking", "Responsive UI"],
    image: "/images/projects/kusum.png",
    liveUrl: "https://www.kusumairporthotel.com/",
    featured: true,
    category: "Hospitality",
  },
  {
    id: "yamburi",
    title: "Yamburi",
    description: "Web & digital agency site with online checkout",
    longDescription:
      "Website for a South African web and app development agency with service and package pages, pricing plans, quote requests, a cart and PayFast payment checkout.",
    technologies: ["E-commerce", "PayFast", "Responsive UI"],
    image: "/images/projects/yamburi.png",
    liveUrl: "https://www.yamburi.co.za/",
    featured: true,
    category: "Business",
  },
  {
    id: "gahana-stores",
    title: "Gahana Stores",
    description: "Jewelry store management system",
    longDescription:
      "A complete jewelry store management system with inventory tracking, customer management, and sales reporting.",
    technologies: ["Next.js", "Node.js"],
    image: "/images/projects/gahana.png",
    liveUrl: "https://gahanastores.com/",
    featured: true,
    category: "E-commerce",
  },
  {
    id: "suit-studio-nepal",
    title: "Suit Studio Nepal",
    description: "Fashion e-commerce platform",
    longDescription:
      "E-commerce platform for custom suits and fashion items with size customization and order management.",
    technologies: ["Next.js", "Node.js"],
    image: "/images/projects/suit.png",
    liveUrl: "https://suitstudionepal.com/",
    featured: true,
    category: "E-commerce",
  },
  {
    id: "avani-nepal",
    title: "Avani Nepal",
    description: "Skincare & personal-care e-commerce store",
    longDescription:
      "Online store for a Himalayan skincare brand with hair, skin and body care categories, shop-by-concern filters, ritual sets, bestsellers, cart and customer login.",
    technologies: ["E-commerce", "Responsive UI", "JavaScript"],
    image: "/images/projects/avani.png",
    liveUrl: "https://avaninepal.com/",
    featured: true,
    category: "E-commerce",
  },
  {
    id: "shiva-travels",
    title: "Shiva Travels",
    description: "Travel & tour agency website",
    longDescription:
      "Website for a Nepal travel agency showcasing destinations and services, with a full-screen Himalayan hero, about and contact pages.",
    technologies: ["JavaScript", "Bootstrap", "Responsive UI"],
    image: "/images/projects/shivatravels.png",
    liveUrl: "https://shivatravels.com.np/",
    featured: true,
    category: "Hospitality",
  },
];
