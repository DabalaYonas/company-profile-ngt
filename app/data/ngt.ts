// ============================================================
// NGT Company Profile — Single source of truth for all content
// Update this file to reflect any changes from the client.
// ============================================================

export const company = {
  name: "Next General Trading",
  shortName: "NGT",
  tagline: "IT · Construction · Trading",
  logo: "/logo.png",
  website: "www.ngtechet.com",
  email: "info@ngtechet.com",
  phone: "+251-911-473-611",
  address: "Dabi Complex 3rd Floor No. 004, Airport Road, Addis Ababa, Ethiopia",
};

export const about = {
  heading: "About Our Company",
  body: [
    "NGT works at the intersection of technology, engineering, and procurement. Its integrated service model is intended to reduce fragmentation between equipment sourcing, technical design, on-site implementation, and after-sales support.",
    "For clients, this provides a single coordination point for multidisciplinary assignments involving network infrastructure, power systems, security technologies, data-center equipment, media installations, and selected construction works.",
    "The company brings a multidisciplinary team spanning computer and network engineering, electrical engineering, project management, data-center systems, structured cabling, IT support, and technical training.",
  ],
};

export const vision = {
  heading: "Vision, Mission & Values",
  items: [
    {
      number: "01",
      title: "Our Vision",
      text: "To grow into a leading systems integration and civil engineering partner in Ethiopia and the wider East African market through reliable delivery and scalable service models.",
    },
    {
      number: "02",
      title: "Our Mission",
      text: "To design, build, integrate, and maintain innovative, cost-effective infrastructure that empowers organizations, modernizes operations, and drives economic development.",
    },
    {
      number: "03",
      title: "Our Values",
      text: "Integrity, innovation, customer focus, and commitment to quality guide everything we do. We believe in building lasting partnerships.",
    },
  ],
};

export const capabilities = {
  heading: "Our Corporate Capabilities",
  items: [
    {
      number: "01",
      title: "Information & Communication Technology",
      text: "Enterprise networking, data centers, software development, smart systems, security, broadcasting, and technology consulting.",
      image: "/data-center-image.jpg",
    },
    {
      number: "02",
      title: "Engineering & Construction",
      text: "Civil construction, building development, electrical installations, infrastructure development, interior finishing, and project management.",
      image: "/yabelo-contractuction-site.jpg",
    },
    {
      number: "03",
      title: "Global Trading & Procurement",
      text: "ICT equipment, industrial products, electrical materials, renewable energy equipment, and general merchandise sourcing and supply.",
      image: "/products/server-hardware.jpg",
    },
  ],
};

export const coreValues = {
  heading: "Our Core Values",
  items: [
    { number: "01", title: "Quality",           text: "Maintaining high standards in products, services, and project execution." },
    { number: "02", title: "Integrity",          text: "Conducting business with honesty, transparency, and accountability." },
    { number: "03", title: "Innovation",         text: "Embracing emerging technologies and continuously improving our solutions." },
    { number: "04", title: "Customer Focus",     text: "Understanding client needs and delivering solutions that create value." },
    { number: "05", title: "Professionalism",    text: "Demonstrating responsibility, teamwork, and commitment." },
    { number: "06", title: "Continuous Growth",  text: "Investing in knowledge, people, technology, and strategic partnerships." },
  ],
};

export const whyNGT = {
  heading: "Why Choose NGT?",
  items: [
    {
      title: "Single-Point Integration",
      text: "Bridging the gap between software, hardware, electrical power, and civil requirements.",
      icon: "link",
    },
    {
      title: "Skilled Human Capital",
      text: "Multidisciplinary engineers and certified specialists deployed on every project tier.",
      icon: "users",
    },
    {
      title: "Strict Quality & Fair Pricing",
      text: "Prioritizing genuine tier-1 technology partners and sustainable, competitive pricing over short-term margins.",
      icon: "badge",
    },
    {
      title: "Local Execution & Agility",
      text: "Deep familiarity with local operational landscapes, regulatory frameworks, and rapid mobilization across Ethiopia.",
      icon: "map",
    },
  ],
};

export const projects = {
  heading: "Our Projects",
  items: [
    {
      number: "01",
      client: "Oromia Regional Bureau of Finance",
      clientLogo: "/clients/oromia-bureau-finance.webp",
      category: "ICT Infrastructure",
      year: "2023",
      title: "Electronic Government Procurement Infrastructure",
      image: "/projects/egp-project.jpg",
      images: ["/projects/egp-project.jpg", "/projects/egp-project.jpg", "/projects/egp-project.jpg"],
      scope: "Deployment of data, application, and storage server networks supporting a regional electronic government procurement platform, using a Huawei-based computing environment.",
      outcome: "Supports digital procurement processing, protects sensitive transaction data, and improves the availability and transparency of public procurement workflows.",
    },
    {
      number: "02",
      client: "Mettu University",
      clientLogo: "/clients/metu-university.webp",
      category: "Broadcasting",
      year: "2022",
      title: "Community FM Radio Station",
      image: "/projects/radio-station.jpg",
      images: ["/projects/radio-station.jpg", "/projects/radio-station.jpg", "/projects/radio-station.jpg"],
      scope: "Design coordination, equipment positioning, deployment, calibration, and commissioning of community broadcasting and studio systems including Ecreso Worldcast, OMB, and DB Electronics equipment.",
      outcome: "Provision of an institutional broadcasting capability to support community information sharing and educational outreach.",
    },
    {
      number: "03",
      client: "Sidama National Regional State Finance Office",
      clientLogo: "/clients/sidama-finance-logo.png",
      category: "Server Infrastructure",
      year: "2023",
      title: "Enterprise Server Delivery",
      image: "/products/server-rack.jpg",
      images: ["/products/server-rack.jpg", "/products/server-rack.jpg", "/products/server-rack.jpg"],
      scope: "Sourcing, delivery, installation, and commissioning of enterprise server and storage hardware for the regional finance office.",
      outcome: "Delivered and commissioned server infrastructure supporting the office's enterprise workloads and data processing.",
    },
    {
      number: "04",
      client: "Addis Ababa City Administration Finance Bureau",
      clientLogo: "/clients/aa-administration-bureau-finance.webp",
      category: "Server Infrastructure",
      year: "2023",
      title: "Enterprise Server Infrastructure",
      image: "/products/server-rack.jpg",
      images: ["/products/server-rack.jpg", "/products/server-rack.jpg", "/products/server-rack.jpg"],
      scope: "Sourcing, delivery, staging, and commissioning of Huawei enterprise server nodes and storage infrastructure.",
      outcome: "Expanded server and storage capacity to support sensitive audit information and high-volume query workloads.",
    },
    {
      number: "05",
      client: "Ethiopia Construction Works Corporation",
      clientLogo: "/clients/ECWC_logo.png",
      secondaryLogo: "/clients/ethiopian-airlines-logo.png",
      secondaryClient: "Ethiopian Airlines Group",
      category: "Civil & Aviation",
      year: "2024",
      title: "Yabelo Airport Airfield Development",
      image: "/projects/yabelo-airport-runway.jpg",
      images: ["/projects/yabelo-airport-runway.jpg", "/projects/yabelo-airport-runway.jpg", "/projects/yabelo-airport-runway.jpg"],
      scope: "Sub-contracted field preparation, civil leveling, structural base works, and runway construction under Ethiopia Construction Works Corporation.",
      outcome: "Contributing to regional aviation and logistics infrastructure.",
    },
    {
      number: "06",
      client: "Dambi Dollo University",
      clientLogo: "/clients/Dembidolo_University.webp",
      category: "Enterprise Networking",
      year: "2024",
      title: "Network Infrastructure Expansion",
      image: "/projects/university-network.jpg",
      images: ["/projects/university-network.jpg", "/projects/university-network.jpg", "/projects/university-network.jpg"],
      scope: "Supply of network infrastructure equipment; structured cabling installation; horizontal and vertical cabling; enterprise LAN infrastructure; installation, configuration, testing, active-port labeling and commissioning.",
      outcome: "Completed within the contract period and within budget. Contract value: ETB 136,930,401.25. Includes one year of comprehensive onsite support and maintenance.",
    },
    {
      number: "07",
      client: "Dambi Dollo University",
      clientLogo: "/clients/Dembidolo_University.webp",
      category: "Broadcasting",
      year: "2022",
      title: "Community FM Radio Facility",
      image: "/projects/radio-station.jpg",
      images: ["/projects/radio-station.jpg", "/projects/radio-station.jpg", "/projects/radio-station.jpg"],
      scope: "Supply, installation and testing of FM transmitter-site equipment including the transmission tower; supply, installation and testing of FM studio-site equipment; powering, termination checks and verification of proper installation.",
      outcome: "Fully operational community FM radio broadcasting facility delivered as a turnkey project. Contract value: ETB 63,279,901.94.",
    },
    {
      number: "08",
      client: "Dambi Dollo University",
      clientLogo: "/clients/Dembidolo_University.webp",
      category: "Security & Surveillance",
      year: "2022",
      title: "IP CCTV Surveillance System",
      image: "/projects/cctv-system.jpg",
      images: ["/projects/cctv-system.jpg", "/projects/cctv-system.jpg", "/projects/cctv-system.jpg"],
      scope: "Supply and installation of IP cameras, NVRs and networking equipment; horizontal and vertical cabling; core and access switch configuration; network interconnection; equipment powering, testing and installation verification.",
      outcome: "Comprehensive IP surveillance infrastructure covering the university campus. Contract value: ETB 15,061,029.05.",
    },
    {
      number: "09",
      client: "Dambi Dollo University",
      clientLogo: "/clients/Dembidolo_University.webp",
      category: "Digital Infrastructure",
      year: "2023",
      title: "Digital Library",
      image: "/projects/ddu-smart-class.jpg",
      images: ["/projects/ddu-smart-class.jpg", "/projects/ddu-smart-class.jpg", "/projects/ddu-smart-class.jpg"],
      scope: "Supply of 210 desktop computers; supply of furniture and networking devices; trunking and UTP cable installation; Cisco switch configuration; IP camera installation and configuration; digital display installation and configuration; NVR and storage configuration; and core-switch configuration and connectivity.",
      outcome: "Fully equipped digital library supporting institutional ICT access and large-scale computer deployment for 210 workstations.",
    },
    {
      number: "10",
      client: "Dambi Dollo University",
      clientLogo: "/clients/Dembidolo_University.webp",
      category: "Smart Education",
      year: "2023",
      title: "Virtual Smart Classroom",
      image: "/projects/ddu-smart-class.jpg",
      images: ["/projects/ddu-smart-class.jpg", "/projects/ddu-smart-class.jpg", "/projects/ddu-smart-class.jpg"],
      scope: "Networking, access-control systems, fibre-optic cable installation, fire-alarm installation, camera and telephone systems, and virtual smart systems and related applications.",
      outcome: "Integrated educational technology environment supporting modern virtual classroom delivery.",
    },
    {
      number: "11",
      client: "Dambi Dollo University",
      clientLogo: "/clients/Dembidolo_University.webp",
      category: "Civil & Interior",
      year: "2023",
      title: "Staff Meeting Hall",
      image: "/projects/ddu-meeting-hall.jpg",
      images: ["/projects/ddu-meeting-hall.jpg", "/projects/ddu-meeting-hall.jpg", "/projects/ddu-meeting-hall.jpg"],
      scope: "Design, renovation and furnishing of a 163 m² staff meeting hall. Scope includes demolition, carpentry and joinery, ceiling and wall cladding, floor finishing, window curtaining, painting, furniture, electrical installation, internet and sound-system installation.",
      outcome: "Fully renovated and furnished 163 m² meeting hall delivered to institutional standards.",
    },
    {
      number: "12",
      client: "Dambi Dollo University",
      clientLogo: "/clients/Dembidolo_University.webp",
      category: "Civil & Interior",
      year: "2023",
      title: "Administrative Building Renovation",
      image: "/projects/ddu-president-office.jpg",
      images: ["/projects/ddu-president-office.jpg", "/projects/ddu-president-office.jpg", "/projects/ddu-president-office.jpg"],
      scope: "Renovation of a G+4 building including the Academic and Administrative Vice President's Office. Scope: demolition, block works, plastering, carpentry and joinery, ceiling and wall cladding, floor finishing, window curtaining, aluminium works, painting, office furniture, electrical installation and an interactive display screen.",
      outcome: "Comprehensive civil, interior, electrical and technology integration across a multi-storey administrative building.",
    },
  ],
};

export const team = {
  heading: "Meet Our Team",
  members: [
    {
      name: "Abraham Gizaw",
      role: "Chief Executive Officer (CEO)",
      bio: "A Computer Engineer, educator, and PhD candidate with more than 15 years of experience in ICT administration. Provides strategic leadership for NGT, guiding its business direction, technology initiatives, and growth.",
      photo: "/team/abraham.jpg",
    },
    {
      name: "Sisay Tolera",
      role: "Chief Finance Officer (CFO)",
      bio: "A finance professional responsible for overseeing the company's financial operations, budgeting, and financial planning. Supports sound financial management and long-term sustainability.",
      photo: "/team/sisay-tolera.jpg",
    },
    {
      name: "Naol Gizaw",
      role: "Project Coordinator",
      bio: "Coordinates project activities and cross-functional teams across NGT project sites, supporting workforce coordination, site activities, operational efficiency, safety, and quality control.",
      photo: "/team/naol.jpg",
    },
    {
      name: "Chala Elias",
      role: "IT Project Manager",
      bio: "Coordinates IT project activities and cross-functional teams to support successful project delivery, managing implementation activities and ensuring alignment with client requirements.",
      photo: "/team/chala.jpg",
    },
    {
      name: "Elias Alemu",
      role: "Senior Engineer",
      bio: "A senior engineering professional with experience in enterprise IT systems, network infrastructure, and technical project implementation. Contributes to technical planning and solution design.",
      photo: "/team/elias.jpeg",
    },
    {
      name: "Robera Yonas",
      role: "Site Manager & Lead Engineer",
      bio: "Coordinates on-site technical implementation and networking infrastructure activities including installation planning, hardware provisioning, network topology, and field quality control.",
      photo: "/team/robera.jpg",
    },
    {
      name: "Meron Abebe",
      role: "Finance & Administrative Assistant",
      bio: "Supports NGT's financial and administrative operations, contributing to effective coordination of daily office activities including financial documentation and record keeping.",
      photo: "/team/meron.jpg",
    },
    {
      name: "Dabala Yonas",
      role: "Software Engineer & Content Manager",
      bio: "Responsible for software development and digital content management at NGT, contributing to design, development, and maintenance of software solutions and the company's online presence.",
      photo: "/team/dabala-yonas.jpg",
    },
    {
      name: "Abiyot Lucho",
      role: "Procurement & Logistics Officer",
      bio: "Responsible for coordinating procurement and logistics activities at NGT, including sourcing materials, equipment, and supplies, coordinating with suppliers, and supporting timely acquisition.",
      photo: "/team/abiot.jpg",
    },
  ],
};

export const stats = [
  { value: "10+",  label: "Years of Experience" },
  { value: "50+",  label: "Projects Delivered" },
  { value: "30+",  label: "Expert Team Members" },
  { value: "15+",  label: "Enterprise Clients" },
];

export const services = {
  heading: "Our Services",
  items: [
    {
      category: "ICT Solutions",
      color: "#a2ce39",
      list: [
        "Enterprise Network Design & Deployment",
        "Data Center Build & Management",
        "IP Surveillance & Access Control",
        "Structured Cabling Systems",
        "Software Development & Integration",
        "Smart Classroom & AV Systems",
        "Community FM Radio Stations",
        "IT Support & Managed Services",
      ],
    },
    {
      category: "Engineering & Construction",
      color: "#5971c8",
      list: [
        "Civil & Structural Construction",
        "Building Development & Fit-Out",
        "Electrical Installations",
        "Airport & Aviation Infrastructure",
        "Interior Design & Finishing",
        "Project & Site Management",
        "Multipurpose Complex Development",
        "Renovation & Refurbishment",
      ],
    },
    {
      category: "Trading & Procurement",
      color: "#a2ce39",
      list: [
        "ICT Equipment Supply",
        "Server & Storage Hardware",
        "Networking & Security Gear",
        "Electrical & Power Materials",
        "Renewable Energy Equipment",
        "Industrial Products",
        "Office Furniture & Fit-Out",
        "General Merchandise",
      ],
    },
  ],
};

export const clients = {
  heading: "Our Clients",
  items: [
    { name: "Oromia Bureau of Finance",          logo: "/clients/oromia-bureau-finance.webp" },
    { name: "Sidama Finance Bureau",              logo: "/clients/sidama-finance-logo.png" },
    { name: "Ethiopian Electric Utility",         logo: "/clients/ethio_elec_logo.webp" },
    { name: "St. Paul's Hospital",                logo: "/clients/Pauls_hospital_logo.webp" },
    { name: "AASTU",                              logo: "/clients/aastu_logo.webp" },
    { name: "Addis Ababa University",             logo: "/clients/Addis_Ababa_University_logo.webp" },
    { name: "ASTU",                               logo: "/clients/astu.webp" },
    { name: "African Union",                      logo: "/clients/au_logo.webp" },
    { name: "Commercial Bank of Ethiopia",        logo: "/clients/cbe_logo.webp" },
    { name: "Dangote Cement",                     logo: "/clients/dangote_logo.webp" },
    { name: "Dambi Dollo University",             logo: "/clients/Dembidolo_University.webp" },
    { name: "Ethiopian Airlines",                 logo: "/clients/ethiopian-airlines-logo.png" },
    { name: "Ethiopia Construction Works Corp.",  logo: "/clients/ECWC_logo.png" },
    { name: "Mettu University",                   logo: "/clients/metu-university.webp" },
    { name: "Amhara Agricultural Corp.",          logo: "/clients/Ahmara_agri_logo.webp" },
    { name: "AA Administration Bureau",           logo: "/clients/aa-administration-bureau-finance.webp" },
    { name: "Public Social Security Agency",      logo: "/clients/public-social-security-agency.webp" },
  ],
};

export const partners = {
  heading: "Our Technology Partners",
  items: [
    { name: "Huawei",         logo: "/partners/huawei.png" },
    { name: "Cisco",          logo: "/partners/cisco.png" },
    { name: "Hikvision",      logo: "/partners/hikvision.png" },
    { name: "Fortinet",       logo: "/partners/fortinet.png" },
    { name: "Ubiquiti",       logo: "/partners/ubiquiti.png" },
    { name: "Aruba Networks", logo: "/partners/aruba-network.png" },
    { name: "Samsung",        logo: "/partners/samsung.png" },
    { name: "AVer",           logo: "/partners/aver.png" },
    { name: "Dintek",         logo: "/partners/dintek.png" },
    { name: "Aura",           logo: "/partners/aura.png" },
  ],
};
