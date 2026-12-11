type Project = {
  name: string
  description: string
  link?: string
  video?: string
  slug: string
  legacyAnchor?: string
  mediaAlt?: string
  highlights: string[]
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link?: string
  id: string
  highlights: string[]
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

type InstagramPost = {
  id: string
  image: string
  alt: string
  caption: string
  href: string
}

type InstagramProfile = {
  name: string
  handle: string
  bio: string
  image: string
}

type Activity = {
  id: string
  title: string
  description: string
}

type Education = {
  institution: string
  degree: string
  start: string
  end: string
  link: string
  id: string
}

export const PROJECTS: Project[] = [
  {
    name: 'BioMEMS Microneedles for Levodopa Sensing',
    description:
      'At NYU, I modeled a swellable hyaluronic acid microneedle patch concept for measuring levodopa in interstitial fluid. The model tracked fluid uptake, drug transport through the hydrogel, and the response at the sensing electrode.',
    slug: 'biomems',
    video: '/biomems-mold.webp',
    mediaAlt: 'CAD rendering of the mold master for the 37-needle BioMEMS array',
    highlights: [
      'Ran 74 Python finite-volume transport simulations and separately screened the needles for elastic buckling.',
      'The reference pulse simulation predicted a 5.8-minute lag to peak current and a 1.8-minute recovery.',
      'For the 37-needle array under a fixed levodopa input, the model predicted 124 minutes from dry and 16 minutes from prehydrated to reach 90% of steady current. Visualized the design and predicted transport in ParaView.',
    ],
  },
  {
    name: 'Limiting Oxygen Index Test Apparatus',
    description:
      'I designed a bespoke limiting oxygen index apparatus in SolidWorks and fabricated it from scratch with a four-person team at the NYU Fire Lab for combustion and flame-spread research.',
    slug: 'loi-apparatus',
    highlights: [
      'Followed ASTM D2863 and ISO 4589 and selected and integrated the sensors and test instrumentation.',
      'Produced machining drawings with GD&T per ASME Y14.5-2018 and documented the assembly and test setup.',
      'Used hot-wire anemometry to check ANSYS Fluent and OpenLB airflow predictions after refining the mixing chamber geometry.',
    ],
  },
  {
    name: 'Teleoperated Robotic Slit Lamp',
    description:
      'At Eyemote Vision, I designed the mechanical assemblies for a remotely operated slit lamp and led the team that built the first working prototype.',
    slug: 'eyemote-slit-lamp',
    highlights: [
      'Worked with healthcare professionals to define product requirements and designed the assemblies in SolidWorks.',
      'Led a 12-person team across mechanical design, computer science, and embedded systems to integrate electronics, firmware, and imaging software.',
      'Refined sensor alignment and troubleshot reliability across 50+ prototype iterations using bench tests and clinical feedback. Maintained bills of materials, assembly instructions, and test checklists.',
    ],
  },
  {
    name: 'Mechanical Testing of 316L Stainless Steel Lattices',
    description:
      'In a three-person NYU team, I tested the compression and tensile response of 10 lattice specimens made by laser powder bed fusion.',
    slug: 'lattice-testing',
    highlights: [
      'Used an Instron universal testing machine to measure the response under compression and tension.',
      'Measured compressive stresses of 15.48–18.61 MPa across five specimens at 10 mm of displacement.',
    ],
  },
  {
    name: 'High-Speed Flashover Detection for Switchgear',
    description:
      'At Siemens Energy, I designed a high-speed current-sensing module to detect localized flashover in gas-insulated switchgear.',
    video: '/P1.webp',
    slug: 'switchgear-flashover-detection',
    legacyAnchor: 'project-1',
    mediaAlt: 'High speed current detection circuit prototype',
    highlights: [
      'Designed the 240 ns detection module to help identify and isolate the affected chamber.',
    ],
  },
  {
    name: 'Design and Analysis of Solar Ballast Mounting',
    description:
      'Structura Energy Pvt. Ltd. - Led development of a cost-effective, durable solar ballast mounting structure using CAD modeling, 3D printing, and FEA.',
    video: '/P2.webp',
    slug: 'solar-ballast-mounting',
    legacyAnchor: 'project-2',
    mediaAlt: 'Solar ballast mounting design model',
    highlights: [
      'Led development of a robust and efficient solar ballast mounting structure.',
      'Designed cost-effective and durable solutions for flat rooftop installations.',
      'Utilized CAD modeling, 3D printing, and FEA for design and testing.',
    ],
  },
  {
    name: 'Open Source Bio Printer Concept',
    description:
      'MGM University | Reverse Engineering and Additive Manufacturing Lab - Adapted a Voron V0 into a bio printer with a custom extrusion system, specialized nozzles, and bio-ink reservoirs.',
    video: '/P3.webp',
    slug: 'open-source-bioprinter',
    legacyAnchor: 'project-3',
    mediaAlt: 'Open-source bio printer concept prototype',
    highlights: [
      'Used a Voron V0 as the base design for the bio printer.',
      'Configured and modified the Voron V0 to function as a bio printer.',
      'Designed a custom extrusion system for accurate bio-ink flow.',
      'Integrated specialized nozzles and bio-ink reservoirs for biological materials.',
      'Validated precision and reliability through extensive testing.',
    ],
  },
  {
    name: 'Finger Force and Angle Measurement Device',
    description:
      'At Toronto Metropolitan University, I designed and tested a device to measure finger force and angle for stroke rehabilitation research.',
    slug: 'finger-force-measurement',
    legacyAnchor: 'project-4',
    highlights: [
      'Built a custom ESP32 board with a TMC6300-LA motor driver, Hall-effect sensing, and reverse-current sensing.',
      'Wrote the field-oriented motor control logic and calibrated the sensors on the bench.',
      'Verified force accuracy of 0.1 N and angular accuracy of 0.8°.',
    ],
  },
  {
    name: 'Light to Medium Payload Delivery Quadcopter',
    description:
      'MGM University | Reverse Engineering and Additive Manufacturing Lab + Advanced Autonomous Aerial Vehicles Lab - Led the design of a lightweight quadcopter frame with a robust flight control system, achieving a 25-minute flight time.',
    video: '/p4.webp',
    slug: 'payload-delivery-quadcopter',
    legacyAnchor: 'project-5',
    mediaAlt: 'Light to medium payload delivery quadcopter',
    highlights: [
      'Led design and fabrication of a quadcopter for light to medium payload delivery.',
      'Engineered a lightweight yet durable frame using carbon fiber and 3D printed components.',
      'Optimized efficiency and reliability with a robust flight control system.',
      'Achieved a 25-minute flight time for delivery applications.',
    ],
  },
  {
    name: 'ICE to Electric Powertrain Conversion Analysis',
    description:
      'Mahatma Gandhi Missions Polytechnic, Aurangabad - Converted a 2011 TATA Nano from ICE to EV with a BLDC motor, 5 kWh battery, and custom adapter plates, achieving a 50 km range and 60 km/h top speed.',
    video: '/P5.webp',
    slug: 'electric-powertrain-conversion',
    legacyAnchor: 'project-6',
    mediaAlt: 'ICE to electric powertrain conversion analysis',
    highlights: [
      'Led the conversion of a 2011 TATA Nano from ICE to an EV powertrain.',
      'Replaced the combustion engine with a high-torque BLDC motor and 5 kWh lithium-ion pack.',
      'Developed custom adapter plates and an electronic throttle control system.',
      'Achieved a 50 km range and 60 km/h top speed.',
    ],
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'NYU Tandon School of Engineering',
    title: 'Teaching Assistant, Engineering Design Methods',
    start: 'Sep 2026',
    end: 'Present',
    link: 'https://engineering.nyu.edu',
    id: 'nyu-ta',
    highlights: [
      'Taught 85 students to build SolidWorks parts, assemblies, and 2D engineering drawings for ME-UY 2123.',
      'Created modeling and drawing assignments with step-by-step solutions.',
      'Reviewed 2,500+ submissions and gave feedback on geometry, mass properties, and drawing accuracy.',
    ],
  },
  {
    company: 'NYU Fire Lab / Ignyte Lab',
    title: 'Graduate Summer Researcher',
    start: 'Jun 2026',
    end: 'Present',
    id: 'nyu-fire-lab',
    highlights: [
      'Designed and fabricated a Limiting Oxygen Index apparatus within a four-person team, following ASTM D2863 and ISO 4589.',
      'Integrated test instrumentation and checked airflow predictions against hot-wire anemometry measurements.',
    ],
  },
  {
    company: 'Eyemote Vision Inc.',
    title: 'Hardware Engineering Lead',
    start: 'Jul 2023',
    end: 'Aug 2025',
    link: 'https://eyemote.vision',
    id: 'work1',
    highlights: [
      'Designed slit-lamp assemblies in SolidWorks and led a 12-person team to build and integrate the first working prototype.',
      'Refined sensor alignment and reliability through 50+ prototype iterations and maintained the BOM, assembly instructions, and test checklists.',
      'Directed the design and rollout of an integrated EHR platform to streamline interoperability and clinical workflows.',
      'Managed investor, NGO, and legal stakeholder engagement to secure early-stage funding and partnerships.',
    ],
  },
  {
    company: 'Siemens Energy Ltd.',
    title: 'Engineering Intern, Gas-Insulated Switchgear',
    start: 'Mar 2023',
    end: 'May 2023',
    link: 'https://www.siemens.com',
    id: 'work2',
    highlights: [
      'Built an augmented reality library for onsite demos of the 8DN8, 8DN9, and 8DQ1 switchgear families.',
      'Designed a 240 ns high-speed current detection module for localized GIS flashover.',
    ],
  },
  {
    company: 'Toronto Metropolitan University - Haptics and Telerobotics Lab',
    title: 'Research Intern',
    start: 'May 2022',
    end: 'Jul 2022',
    link: 'https://www.torontomu.ca',
    id: 'work3',
    highlights: [
      'Built a finger force and angle sensing device for a stroke rehabilitation study.',
      'Built a custom controller board and wrote the field-oriented motor control logic.',
      'Calibrated the sensors and verified 0.1 N force accuracy and 0.8° angular accuracy.',
    ],
  },
  {
    company:
      'MGM University - Additive Manufacturing and Reverse Engineering Lab',
    title: 'Research Intern',
    start: 'Jan 2021',
    end: 'Mar 2022',
    link: 'https://www.mgmug.in',
    id: 'work4',
    highlights: [
      'Operated and maintained FDM 3D printers for reliable prototyping.',
      'Performed post-processing (sintering, finishing, machining, testing) to improve part performance.',
      'Evaluated prints using MSC Digimat, Simufact Additive, and Hexagon Absolute Arm 83 with RS5 laser scanner.',
    ],
  },
  {
    company: 'Dekson Castings LTD.',
    title: 'Engineering Intern',
    start: 'May 2019',
    end: 'Jun 2019',
    id: 'work5',
    highlights: [
      'Conducted metallurgical testing (hardness, tensile, spectroscopy) on cast components.',
      'Prepared and analyzed samples to study microstructure and grain morphology.',
      'Assessed strength, ductility, and corrosion resistance against relevant standards.',
    ],
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Why NYU',
    description: 'How NYU shaped my trajectory as an engineer and product leader',
    link: '/blog/why-nyu',
    uid: 'blog-1',
  },
  {
    title: 'Why 3D Printing Is The Next Trillion Dollar Market',
    description: 'How additive manufacturing will revolutionize industries and create massive economic opportunity',
    link: '/blog/why-3d-printing-is-next-trillion-dollar-market',
    uid: 'blog-2',
  },
  {
    title: 'Why Mechanical Engineers Should Be Product Leaders',
    description: 'The unique perspective mechanical engineers bring to building great products',
    link: '/blog/why-mechanical-engineers-should-be-product-leaders',
    uid: 'blog-3',
  },
  {
    title: 'Bioprinting: The Future of Medicine',
    description: 'How bioprinting will revolutionize healthcare and save lives',
    link: '/blog/bioprinting-the-future-of-medicine',
    uid: 'blog-4',
  },
  {
    title: 'Sustainability And The Role Of Engineering',
    description: 'Why engineers are key to solving climate change and building sustainable products',
    link: '/blog/sustainability-and-the-role-of-engineering',
    uid: 'blog-5',
  },
  {
    title: 'Responsible Use Of AI',
    description: 'Building AI systems with transparency, fairness, and accountability',
    link: '/blog/responsible-use-of-ai',
    uid: 'blog-6',
  },
  {
    title: 'How Product Development And Vibe Coding Have Empowered A New Generation Of Startup Founders',
    description: 'Why the barrier to building is lower than ever, and what it means for the future',
    link: '/blog/product-dev-and-vibe-coding-empowering-founders',
    uid: 'blog-7',
  },
  {
    title: 'Sales Solves Everything For Startup Founders',
    description:
      'Why even the best ideas fail without clear positioning, sharp ICP, and consistent founder-led sales',
    link: '/blog/sales-solves-everything-for-startup-founders',
    uid: 'blog-8',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/ikasturirangan',
  },
  {
    label: 'Twitter',
    link: 'https://twitter.com/ikasturirangan',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/ikasturirangan',
  },
  {
    label: 'Instagram',
    link: 'https://www.instagram.com/caffeinatedchaosssss',
  },
]

export const INSTAGRAM_PROFILE_URL =
  'https://www.instagram.com/caffeinatedchaosssss/'

export const INSTAGRAM_PROFILE: InstagramProfile = {
  name: 'Caffeinated Chaos',
  handle: '@caffeinatedchaosssss',
  bio: 'Open profile with project updates, social moments, and everyday activities.',
  image: '/avatar.jpeg',
}

export const INSTAGRAM_FEED: InstagramPost[] = [
  {
    id: 'ig-1',
    image: '/0.png',
    alt: 'Engineering desk snapshot',
    caption: 'Prototype nights and build logs.',
    href: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-2',
    image: '/1.png',
    alt: 'Campus life moment',
    caption: 'Campus moments and weekend walks.',
    href: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-3',
    image: '/2.png',
    alt: 'Collaboration session',
    caption: 'Team sessions with builders and creators.',
    href: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-4',
    image: '/3.png',
    alt: 'Creative workshop setup',
    caption: 'Labs, workshops, and maker spaces.',
    href: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-5',
    image: '/4.png',
    alt: 'City snapshot',
    caption: 'City energy, coffee, and deep work.',
    href: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-6',
    image: '/5.png',
    alt: 'Friends and events',
    caption: 'Events, friends, and fun side quests.',
    href: INSTAGRAM_PROFILE_URL,
  },
]

export const ACTIVITIES: Activity[] = [
  {
    id: 'activity-1',
    title: 'Maker Community',
    description:
      'I spend time in prototyping communities, sharing builds, and helping peers ship fast hardware experiments.',
  },
  {
    id: 'activity-2',
    title: 'Weekend Photo Walks',
    description:
      'I enjoy walking around the city with a camera and documenting everyday details that inspire product ideas.',
  },
  {
    id: 'activity-3',
    title: 'Build-and-Teach Sessions',
    description:
      'I run small sessions where we break down engineering concepts into practical mini-projects.',
  },
  {
    id: 'activity-4',
    title: 'Fitness and Recovery',
    description:
      'I keep a steady routine of mobility, workouts, and recovery to stay sharp for long product cycles.',
  },
]

export const EMAIL = 'ikasturirangan@gmail.com'

export const EDUCATION: Education[] = [
  {
    institution: 'New York University Tandon School of Engineering',
    degree: 'Master of Science in Mechanical Engineering (GPA 3.778/4.0)',
    start: 'Sep 2025',
    end: 'Expected May 2027',
    link: 'https://engineering.nyu.edu',
    id: 'edu1',
  },
  {
    institution:
      'MGM’s Jawaharlal Nehru Engineering College - Dr. Babasaheb Ambedkar Technological University',
    degree:
      'Bachelor of Technology - Mechanical Engineering (CGPA: 8.71/10)',
    start: 'Aug 2020',
    end: 'Aug 2023',
    link: 'https://www.jnec.org',
    id: 'edu2',
  },
  {
    institution: 'MGM’s Polytechnic, Aurangabad',
    degree:
      'Diploma in Engineering - Mechanical Engineering (Percentage: 89.90)',
    start: 'Jul 2017',
    end: 'Jul 2020',
    link: 'https://mgmpoly.org',
    id: 'edu3',
  },
]
