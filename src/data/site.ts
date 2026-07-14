/**
 * Central content file for the Rachana Construction Company website.
 * All copy, projects, stats and contact details live here —
 * edit this file to update the site without touching components.
 * Content sourced from the official company profile (2025).
 */

export const company = {
  name: "Rachana Construction Company",
  shortName: "Rachana",
  tagline: "Building A Stronger Nation. Creating A Sustainable Tomorrow.",
  subTagline:
    "Established in 1978, Rachana Construction Company is an AA-Class, Special Category-I contractor delivering bridges, flyovers, railway over-bridges and urban infrastructure across India.",
  founded: 1978,
  phone: "+91 98241 37791",
  landline: "02646-272739 / 272197",
  email: "Rachana1815@gmail.com",
  address: "Plot No. 1815, Phase-I, GIDC Panoli, Ta. Ankleshwar, Dist. Bharuch, Gujarat",
  headOffice: "At & Po. Maktupur, Ta. Unjha, Dist. Mehsana, Gujarat",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Safety", href: "/safety" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact", href: "/contact" },
];

export const heroStats = [
  { value: 835, prefix: "₹", suffix: ".93 Cr", label: "Turnover FY 2024–25" },
  { value: 100, prefix: "", suffix: "+", label: "Bridges Delivered" },
  { value: 47, prefix: "", suffix: "+", label: "Years of Excellence" },
  { value: 400, prefix: "", suffix: "+", label: "Skilled Professionals" },
];

/** States where Rachana has delivered projects — from the official profile */
export const states = [
  "Gujarat",
  "Maharashtra",
  "Rajasthan",
  "Madhya Pradesh",
  "Uttar Pradesh",
  "Bihar",
  "West Bengal",
  "Jharkhand",
  "Chhattisgarh",
  "Odisha",
  "Tamil Nadu",
  "Andhra Pradesh",
  "Karnataka",
  "Assam",
];

/** Scroll-storytelling steps — how a bridge gets built */
export const buildSteps = [
  {
    step: "01",
    title: "Investigation & Foundation",
    text: "Geotechnical surveys, hydrology studies and deep pile foundations — 1000 to 1500 mm diameter piles engineered into the ground before anything rises above it.",
  },
  {
    step: "02",
    title: "Substructure Rises",
    text: "RCC piers, pier caps and abutments cast with quality-controlled concrete — the muscle that will carry thousands of vehicles a day.",
  },
  {
    step: "03",
    title: "Superstructure Spans",
    text: "PSC girders launched span by span, deck slabs stitched across — the moment a crossing becomes a bridge.",
  },
  {
    step: "04",
    title: "Nation Connected",
    text: "Wearing coat, crash barriers, lighting and load testing — handed over to the government, built to serve for generations.",
  },
];

export const about = {
  heading: "Building Landmark Infrastructure Since 1978",
  paragraphs: [
    "Established in 1978 by the visionary Late Shri Ishwarbhai Shivaramdas Patel, Rachana Construction Company has grown from a small construction enterprise into one of India's most trusted and respected infrastructure companies — with more than four decades of commitment, hard work and unwavering integrity.",
    "We specialise in the design and construction of bridges, flyovers, railway over-bridges, elevated corridors, highways, marine structures, irrigation projects, water supply and urban infrastructure. Our strong technical capabilities, modern construction equipment, skilled professionals and a culture of integrity have earned us the trust of government authorities, consultants and clients across the nation.",
  ],
  vision:
    "To be a leading infrastructure construction company recognised for engineering excellence, innovation and sustainable development, creating enduring value for our stakeholders and the nation.",
  mission:
    "To deliver world-class infrastructure solutions with the highest standards of quality, safety and timely execution through advanced technology, skilled people and ethical business practices, contributing to India's growth and prosperity.",
  highlights: [
    { title: "AA-Class Registration", text: "The highest category awarded by the Government of Gujarat for construction works." },
    { title: "Special Category-I (Bridges)", text: "Authorised to execute large and complex bridge projects of national importance." },
    { title: "Pan-India Presence", text: "Projects delivered across 14 states — from Gujarat and Rajasthan to Assam and Tamil Nadu." },
    { title: "400+ Professionals", text: "Experienced engineers, skilled workforce and dedicated professionals driving our success." },
  ],
};

export const services = [
  {
    title: "Bridge Construction",
    description:
      "Major and minor bridges, river bridges and extradosed bridges — from deep pile foundations to PSC girder and T-beam superstructures.",
    icon: "bridge",
  },
  {
    title: "Flyovers & Elevated Corridors",
    description:
      "Urban flyovers and elevated corridors built over live traffic with segmental construction and precise traffic management.",
    icon: "flyover",
  },
  {
    title: "Railway Over Bridges",
    description:
      "ROBs executed in coordination with Indian Railways — steel and PSC spans launched over live tracks under precisely timed blocks.",
    icon: "rail",
  },
  {
    title: "Highways & Roads",
    description:
      "State highways, urban roads and approaches with rigid and flexible pavements built to IRC standards.",
    icon: "road",
  },
  {
    title: "Marine Structures",
    description:
      "Jetties, coastal protection and marine civil works engineered for the toughest environments.",
    icon: "marine",
  },
  {
    title: "Irrigation & Dams",
    description:
      "Canals, aqueducts, weirs and dam works supporting agriculture and water resource management.",
    icon: "dam",
  },
  {
    title: "Water Supply & Sewage",
    description:
      "Water supply networks, pumping stations and sewage infrastructure for growing cities.",
    icon: "water",
  },
  {
    title: "Urban Infrastructure",
    description:
      "City roads, storm-water systems and public infrastructure that improve everyday urban life.",
    icon: "urban",
  },
];

export type Project = {
  /** URL slug for the detail page: /projects/<slug> */
  slug: string;
  name: string;
  location: string;
  client: string;
  value: string;
  span: string;
  year: string;
  category: string;
  description: string;
  /** Longer story shown on the detail page */
  execution: string;
  /** Scope-of-work bullets for the detail page */
  scope: string[];
  /** Photo shown on project cards — drop files into public/images/ and update the path */
  image: string;
  /** Gradient stops kept as artwork fallback */
  art: { from: string; to: string };
};

export const projects: Project[] = [
  {
    slug: "patna-mithapur-yarpur-flyover",
    name: "Mithapur–Yarpur Flyover, Patna",
    location: "R-Block Junction, Patna, Bihar",
    client: "Bihar Rajya Pul Nirman Nigam Ltd.",
    value: "₹ 164.47 Cr",
    span: "≈1,270 m · elevated rotary",
    year: "2021",
    category: "Urban Flyover",
    description:
      "A flyover connecting the Mithapur flyover to the Bhikhari Thakur (Yarpur) flyover via R-Block Junction — approach roads, retaining walls, service roads, an elevated rotary and electrification across roughly 1,270 metres of Patna town.",
    execution:
      "Built on 1200 mm diameter pile foundations through one of Patna's densest corridors. The superstructure combines 43 spans of 25 m PSC-I girders, 35 spans of PSC box girders, voided and solid slabs, and steel composite girders — culminating in a fully elevated rotary interchange, delivered with electrification and service roads in 2021.",
    scope: [
      "1200 mm dia pile foundations",
      "43 × 25 m PSC-I girder spans + 35 PSC box girder spans",
      "Elevated rotary interchange at R-Block Junction",
      "Approach roads, retaining walls, service roads & electrification",
    ],
    image: "/images/proj-patna.jpg",
    art: { from: "#0f5e8c", to: "#1799d6" },
  },
  {
    slug: "deesa-elevated-corridor-nh27",
    name: "Deesa Elevated Corridor, NH-27",
    location: "Deesa Town, Gujarat",
    client: "NHAI, New Delhi",
    value: "₹ 194.25 Cr",
    span: "3.75 km · 105 spans × 30 m",
    year: "Completed",
    category: "Elevated Corridor",
    description:
      "A 4-lane elevated corridor through Deesa Town on NH-27 (old NH-14), from km 565.850 to km 569.600 — 3.75 kilometres of continuous elevated highway for the National Highways Authority of India.",
    execution:
      "One hundred and five spans of 30 metres each carry the 4-lane carriageway over the town on 1000 mm diameter pile foundations with PSC girder superstructure — keeping national highway traffic moving above while the town breathes below.",
    scope: [
      "3.75 km continuous elevated corridor on NH-27",
      "105 spans × 30 m PSC girder superstructure",
      "1000 mm dia pile foundations",
      "Executed for NHAI, New Delhi",
    ],
    image: "/images/proj-deesa.jpg",
    art: { from: "#0c4d74", to: "#3db2f0" },
  },
  {
    slug: "sanathal-rob-cum-flyover",
    name: "Sanathal ROB-cum-Flyover, SP Ring Road",
    location: "Sanathal Circle, Ahmedabad",
    client: "AUDA, Ahmedabad",
    value: "₹ 91.88 Cr",
    span: "6-lane ROB + 4-lane FOB",
    year: "2023",
    category: "Railway Over Bridge",
    description:
      "A 6-lane railway over-bridge combined with a 4-lane flyover and 3-lane grade separators at LC No. 33A on the SP Ring Road at Sanathal Circle — one of Ahmedabad's busiest junctions.",
    execution:
      "T-beam girders of 25.30 m span the Bopal (6 spans) and Aslali (7 spans) sides, with composite girders of 19.24 m and 31.24 m over the railway portion and two obligatory 45 m PSC box spans. Retaining walls run 210 m on the Bopal side and 229 m on the Aslali side.",
    scope: [
      "6-lane ROB + 4-lane flyover with 3-lane grade separators",
      "Railway spans: 19.24 m & 31.24 m composite girders",
      "2 obligatory spans × 45 m PSC box",
      "439 m of RE walls + 224 m limb walls",
    ],
    image: "/images/proj-sanathal.jpg",
    art: { from: "#123f5e", to: "#2aa7e0" },
  },
  {
    slug: "dehgam-junction-flyover",
    name: "Dehgam Junction Flyover, SP Ring Road",
    location: "Dehgam Junction, Ahmedabad",
    client: "AUDA, Ahmedabad",
    value: "₹ 60.34 Cr",
    span: "34 spans · twin structures",
    year: "2022",
    category: "Urban Flyover",
    description:
      "A flyover carrying the SP Ring Road over Dehgam Junction — twin parallel split structures delivered for the Ahmedabad Urban Development Authority in 2022.",
    execution:
      "Two split flyover structures run parallel on 1.5 m and 1.2 m diameter bored cast-in-situ piles — four obligatory spans of 40 m, two spans of 9.50 m, sixteen of 25 m and twelve of 12 m, all carrying PSC girder superstructure over one of the ring road's busiest junctions.",
    scope: [
      "Twin parallel split flyover structures",
      "1.5 m & 1.2 m dia bored cast-in-situ piles",
      "4 obligatory spans × 40 m + 28 further spans",
      "PSC girder superstructure",
    ],
    image: "/images/proj-dehgam.jpg",
    art: { from: "#0d3b5c", to: "#1799d6" },
  },

  {
    slug: "ghadkhol-four-lane-rob",
    name: "Ghadkhol 4-Lane ROB, Ankleshwar",
    location: "Ghadkhol, Ta. Ankleshwar, Dist. Bharuch",
    client: "Panchayat R&B Division, Bharuch",
    value: "₹ 60.25 Cr",
    span: "1,100 m · 51 spans",
    year: "2021",
    category: "Railway Over Bridge",
    description:
      "An 1,100-metre four-lane railway over-bridge with divided carriageway approaches near village Ghadkhol in Ankleshwar Taluka — replacing level crossing No. 173-A.",
    execution:
      "Fifty-one spans of 21.60 m RCC T-beam deck ride on 1500 mm diameter pile foundations. All concrete was produced in controlled cement concrete — M35 for the structure, with RCC wearing coat and M30 approach slabs.",
    scope: [
      "1,100 m four-lane ROB with divided carriageway",
      "51 spans × 21.60 m RCC T-beam deck",
      "1500 mm dia pile foundations",
      "Controlled concrete M35 / M30 throughout",
    ],
    image: "/images/proj-ghadkhol.jpg",
    art: { from: "#155a80", to: "#4fc3ff" },
  },
  {
    slug: "dfccil-twin-robs",
    name: "Twin ROBs, Dedicated Freight Corridor",
    location: "Palanpur–Ahmedabad Section, Gujarat",
    client: "DFCCIL, Ahmedabad",
    value: "₹ 68.84 Cr",
    span: "2 ROBs · 36 m composite",
    year: "Completed",
    category: "Railway Over Bridge",
    description:
      "Two road over-bridges with complete approaches at LC No. 214 (Ambliyasan–Dangarwa) and LC No. 220 (Dangarwa–Jhulasan) on the Palanpur–Ahmedabad section of the Western Dedicated Freight Corridor.",
    execution:
      "Built for the Dedicated Freight Corridor Corporation of India on 1200 mm pile foundations — composite girder spans up to 36 m over the freight lines with RCC girder approach spans of 12–24 m across both structures.",
    scope: [
      "2 complete ROBs over the Western DFC",
      "Composite girder spans up to 36 m",
      "RCC girder approaches, 12–24 m spans",
      "1200 mm dia pile foundations",
    ],
    image: "/images/proj-dfccil.jpg",
    art: { from: "#0c4d74", to: "#2aa7e0" },
  },
];

/**
 * Ongoing mega-projects (work in progress).
 * To show more, add an entry here with name, client, value, location, detail
 * and (optionally) a photo in public/images/ — the section lays out any number.
 */
export const ongoingProjects = [
  {
    name: "4/6-Laning of NH-31, West Bengal",
    client: "Ministry of Road Transport & Highways",
    value: "₹ 709.47 Cr",
    location: "Darjeeling & Jalpaiguri, West Bengal",
    image: "/images/proj-nh31.jpg",
    detail: "12 km with both-side service roads, near Shivmandir to Sevoke Army Cantonment — EPC mode, PSC girder structures.",
  },
  {
    name: "High-Level Bridge over River Koshi",
    client: "Bihar Rajya Pul Nirman Nigam Ltd.",
    value: "₹ 326.28 Cr",
    location: "District Saharsa, Bihar",
    image: "/images/proj-koshi.jpg",
    detail: "High-level RCC bridge between Khachurdeva Chowk and Dengrahi Ghat — well foundations with segmental girder superstructure, on EPC mode.",
  },
  {
    name: "Naroda Patiya Through-Flyover",
    client: "Amdavad Municipal Corporation",
    value: "₹ 235.40 Cr",
    location: "Galaxy Junction–Naroda Patiya, Ahmedabad",
    image: "/images/proj-naroda.jpg",
    detail: "Through-flyover from Galaxy Cinema Junction to Naroda Patiya Junction — PSC-I girders up to 30 m and a 40 m voided-slab span.",
  },
];

/** Complete track record — every work from the official company profile */
export const completedWorks = [
  { name: "Sitanagar Char Flyover, Middle Ring Road (TP-11, Puna–Varachha)", employer: "Surat Municipal Corporation (BRTS Cell)", year: "2014", value: "₹ 23.66 Cr" },
  { name: "Utarsanda–Nadiad ROB approaches, Nadiad–Petlad Road", employer: "R&B Division, Nadiad", year: "2015", value: "₹ 31.47 Cr" },
  { name: "Creek Bridge, TP-43 Bamroli–Bhimrad", employer: "Surat Municipal Corporation (Bridge Cell)", year: "2014", value: "₹ 18.92 Cr" },
  { name: "Purna River Bridge, Bardoli–Mahuva–Anaval Road", employer: "R&B Division, Surat", year: "2014", value: "₹ 35.63 Cr" },
  { name: "Harinagar Junction Flyover, Natubhai Circle–Gotri Road", employer: "Vadodara Mahanagar Seva Sadan", year: "2015", value: "₹ 25.98 Cr" },
  { name: "Pali ROB (LC No. C-27) with railway portion", employer: "Rajasthan State Road Dev. Corp.", year: "2013", value: "₹ 12.03 Cr" },
  { name: "Jetalpur ROB near Dinesh Mill, Vadodara", employer: "Vadodara Mahanagar Seva Sadan", year: "2011", value: "₹ 15.43 Cr" },
  { name: "Nava Yard ROB, Vishwamitri–Makarpura, Vadodara", employer: "Vadodara Mahanagar Seva Sadan", year: "2011", value: "₹ 12.46 Cr" },
  { name: "Boriavi ROB, Anand–Boriavi Road (SH-75)", employer: "Gujarat State Road Development Ltd.", year: "2014", value: "₹ 22.40 Cr" },
  { name: "Maharshi Arvind Ghosh Flyover, Varachha, Surat", employer: "Surat Municipal Corporation", year: "2015", value: "₹ 14.31 Cr" },
  { name: "Kharvarnagar Creek Bridge, Udhana (Surat BRTS, JnNURM)", employer: "Surat Municipal Corporation", year: "2012", value: "₹ 17.25 Cr" },
  { name: "Sachin 4-Lane ROB (LC No. 138X/A)", employer: "Surat Urban Development Authority", year: "2014", value: "₹ 35.09 Cr" },
  { name: "Kali Sindh High-Level Bridge, Baran–Jhalawar Mega Highway SH-1A", employer: "PWD, Jhalawar (Rajasthan)", year: "Completed", value: "₹ 41.79 Cr" },
  { name: "Ratlam–Khandwa Section ROB, Indore", employer: "PWD, Indore (M.P.)", year: "Completed", value: "₹ 32.78 Cr" },
  { name: "Basoda ROB, Bhopal–Bina Section, Distt. Vidisha", employer: "PWD, Bhopal (M.P.)", year: "Completed", value: "₹ 38.83 Cr" },
  { name: "Kshipra River High-Level Bridge, Alot–Unhel Road, Ratlam", employer: "PWD, Ratlam (M.P.)", year: "Completed", value: "₹ 12.89 Cr" },
  { name: "Udhna ROB on EPC basis (design to construction), Surat", employer: "Surat Municipal Corporation", year: "Completed", value: "₹ 28.86 Cr" },
  { name: "Jamnagar ROB approaches, Khambhaliya Road (GUDC & SJMMSVY)", employer: "Jamnagar Municipal Corporation", year: "Completed", value: "₹ 27.30 Cr" },
  { name: "Mithapur–Yarpur Flyover with elevated rotary, Patna", employer: "Bihar Rajya Pul Nirman Nigam Ltd.", year: "2021", value: "₹ 164.47 Cr" },
  { name: "Ghadkhol 4-Lane ROB (1,100 m), Ankleshwar", employer: "Panchayat R&B Division, Bharuch", year: "2021", value: "₹ 60.25 Cr" },
  { name: "Four-Lane ROB (LC-102/2E), Jahotaon, JP–Sikar Line, Jaipur", employer: "Jaipur Development Authority", year: "Completed", value: "₹ 54.60 Cr" },
  { name: "Twin ROBs, Palanpur–Ahmedabad Section (Western DFC)", employer: "DFCCIL, Ahmedabad", year: "Completed", value: "₹ 68.84 Cr" },
  { name: "Deesa 4-Lane Elevated Corridor (3.75 km), NH-27", employer: "NHAI, New Delhi", year: "Completed", value: "₹ 194.25 Cr" },
  { name: "Ranasan Junction ROB, SP Ring Road", employer: "AUDA, Ahmedabad", year: "2024", value: "₹ 53.80 Cr" },
  { name: "Sanathal ROB-cum-Flyover (LC 33A), SP Ring Road", employer: "AUDA, Ahmedabad", year: "2023", value: "₹ 91.88 Cr" },
  { name: "Dehgam Junction Flyover, SP Ring Road", employer: "AUDA, Ahmedabad", year: "2022", value: "₹ 60.34 Cr" },
  { name: "Shantipura Junction Flyover, SP Ring Road", employer: "AUDA, Ahmedabad", year: "2023", value: "₹ 93.77 Cr" },
];

/** Equipment for bridges & mass concrete work — from the official profile */
export const equipment = [
  "Piling & drilling rig machines",
  "Computerised batch-mix plants (60 & 30 cum/hr)",
  "Cranes up to 100 T capacity",
  "PSC girder casting beds & shutters",
  "Pre-stressing jacks",
  "Concrete pumps with boom placers",
  "Transit mixers",
  "Poclain excavators & JCBs",
  "Hydra 20 T cranes",
  "Dumpers & water tankers",
  "Graders & earth compactors",
  "Shutter, needle, plate & screed vibrators",
];

/** Company journey — shown as an animated timeline on the About page */
export const milestones = [
  { year: "1978", title: "The Foundation", text: "Late Shri Ishwarbhai Shivaramdas Patel establishes Rachana Construction Company in Mehsana, Gujarat — bridge work begins the same year." },
  { year: "1982", title: "Irrigation & Dams", text: "The company diversifies into irrigation and dam projects, followed by intake wells (1990) and water supply projects (1998)." },
  { year: "2011", title: "The Vadodara ROB Era", text: "Back-to-back railway over-bridges at Jetalpur and Nava Yard for Vadodara Mahanagar Seva Sadan open a decade of ROB expertise." },
  { year: "2021", title: "Landmark Patna Flyover", text: "The ₹164 crore Mithapur–Yarpur flyover with its elevated rotary opens in Patna, alongside the 1,100 m Ghadkhol ROB in Gujarat." },
  { year: "2023", title: "SP Ring Road Series", text: "Sanathal, Shantipura, Dehgam and Ranasan — four major ROB and flyover junctions delivered for AUDA on Ahmedabad's ring road." },
  { year: "2025", title: "₹835.93 Cr & ₹1,270 Cr in Progress", text: "Record turnover, 100+ bridges completed, and ₹1,270+ crore of work in progress including NH-31 in West Bengal and the Koshi River bridge in Bihar." },
];

/** The founder — shown as a tribute on the About page */
export const founder = {
  name: "Late Shri Ishwarbhai Shivaramdas Patel",
  role: "Founder & Chairman",
  image: "/images/founder.jpg",
  quote: "Building Trust. Delivering Excellence. Creating Tomorrow.",
  tribute:
    "In 1978, the visionary Late Shri Ishwarbhai Shivaramdas Patel founded Rachana Construction Company as a small construction enterprise. With more than four decades of commitment, hard work and unwavering integrity, he built it into one of India's trusted and respected infrastructure companies — delivering complex bridges, flyovers, railway over-bridges and highways across the length and breadth of India. His focus remains the company's own: to build landmark infrastructure that enhances connectivity, empowers communities and drives the nation's growth.",
};

/** Management team — from the official company profile */
export const leadership = [
  { name: "Late Shri Ishwarbhai S. Patel", role: "Founder & Chairman", image: "/images/founder.jpg", line: "The visionary who founded the company in 1978 and built its culture of integrity, quality and hard work." },
  { name: "R. I. Patel", role: "Project Engineer", image: "", line: "Civil engineer with 27 years in the field — all of them with Rachana." },
  { name: "M. I. Patel", role: "Project Manager", image: "", line: "Civil engineer with 24 years of experience leading project delivery." },
  { name: "Nishit Patel", role: "Vice President", image: "", line: "MBA with 12 years driving operations, tendering and client relationships." },
];

/** Site-photography gallery — swap these for real project photos in public/images/ */
export const gallery = [
  { src: "/images/proj-deesa.jpg", caption: "Deesa elevated corridor on NH-27 — 3.75 km", tag: "Elevated Corridors" },
  { src: "/images/proj-ghadkhol.jpg", caption: "1,100 m four-lane ROB at Ghadkhol, Ankleshwar", tag: "Railway Over Bridges" },
  { src: "/images/proj-patna.jpg", caption: "Elevated rotary, Mithapur–Yarpur flyover, Patna", tag: "Urban Flyovers" },
  { src: "/images/proj-sanathal.jpg", caption: "Sanathal ROB-cum-flyover, SP Ring Road", tag: "AUDA Works" },
  { src: "/images/proj-udhna.jpg", caption: "Udhna ROB, Surat — delivered on EPC basis", tag: "EPC Delivery" },
  { src: "/images/proj-ranasan.jpg", caption: "Ranasan Junction ROB under construction", tag: "In Execution" },
];

export const capabilities = [
  {
    title: "Bridge Engineering",
    text: "Special Category-I registration for bridge works — authorised to execute large and complex bridge projects of national importance.",
  },
  {
    title: "Project Management",
    text: "Disciplined planning, scheduling and daily progress controls that keep multi-crore projects on time and on budget.",
  },
  {
    title: "Equipment Strength",
    text: "Modern construction equipment — piling rigs, cranes, girder launchers, batching plants and pavers — owned and maintained in-house.",
  },
  {
    title: "Engineering & Design",
    text: "In-house design and estimation teams working with empanelled proof consultants for bridge and heavy-structure design.",
  },
  {
    title: "Quality Systems",
    text: "Advanced technology and quality systems on every site — every concrete batch, steel lot and soil layer tested before work proceeds.",
  },
  {
    title: "Safety Management",
    text: "Safe methods of construction with dedicated safety officers, daily toolbox talks and a company-wide zero-harm culture.",
  },
];

export const certifications = [
  { title: "AA-Class Registration", subtitle: "Highest category — Govt. of Gujarat" },
  { title: "Special Category-I", subtitle: "Bridge works — large-scale projects" },
  { title: "Est. 1978", subtitle: "47+ years of excellence" },
  { title: "₹835.93 Cr Turnover", subtitle: "FY 2024–25 — audited" },
  { title: "400+ Professionals", subtitle: "Engineers & skilled workforce" },
  { title: "Pan-India Operations", subtitle: "Projects across 14 states" },
];

/** Prestigious clients — from the official company profile */
export const clients = [
  "National Highways Authority of India",
  "Indian Railways",
  "Ministry of Road Transport & Highways",
  "Roads & Buildings Department, Gujarat",
  "Ahmedabad Urban Development Authority",
  "Amdavad Municipal Corporation",
  "Surat Municipal Corporation",
  "Vadodara Municipal Seva Sadan",
  "Gujarat State Road Development Corp.",
  "Rajasthan State Road Dev. Corp. (RSRDC)",
  "Jaipur Development Authority",
  "Bihar Rajya Pul Nirman Nigam Ltd.",
  "PWD, Madhya Pradesh",
  "Dedicated Freight Corridor Corp. (DFCCIL)",
  "Rail Vikas Nigam Limited",
];

export const safetyPoints = [
  {
    title: "Safety First Culture",
    text: "Safety of our people and communities is our highest priority — inductions, toolbox talks and stop-work authority for all workers.",
  },
  {
    title: "Quality in Every Project",
    text: "We are committed to delivering superior quality in every project — every batch and every layer tested against IS and IRC codes.",
  },
  {
    title: "Engineering Standards",
    text: "Independent proof-checking, stage-wise inspections and as-built documentation on every structure we hand over.",
  },
  {
    title: "Trained Workforce",
    text: "400+ experienced engineers, certified operators and skilled tradesmen with continuous training across all project sites.",
  },
];

export const sustainabilityPoints = [
  {
    title: "Sustainable Construction",
    text: "We care for the environment and promote sustainable construction practices on every site we operate.",
  },
  {
    title: "Material Efficiency",
    text: "Optimised concrete mix designs, fly-ash utilisation and steel-waste minimisation reduce the footprint of every structure.",
  },
  {
    title: "Community Impact",
    text: "Building infrastructure that connects people, empowers communities and strengthens the nation.",
  },
  {
    title: "Innovation",
    text: "We embrace innovation and technology to create better, longer-lasting and more efficient solutions.",
  },
];
