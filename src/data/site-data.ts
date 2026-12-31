import type { Project, Service, Testimonial } from "@/types/database";

export const BUSINESS_INFO = {
  name: "Suvidha Kitchen & Interiors",
  shortName: "Suvidha Interiors",
  regionalName: "सुविधा अंतर्गत सोल्युशन्स",
  tagline: "Thoughtful home interiors, modular kitchens & turnkey execution",
  experienceYears: "25+",
  rating: 4.7,
  reviewCount: 38,
  // Primary contact details from suvidhainteriors.com + Mulund Google Maps listing
  phones: ["8879486986", "8070444222"] as const,
  phoneDisplay: "8879486986 / 8070444222",
  phoneHref: "tel:+918879486986",
  secondaryPhoneHref: "tel:+918070444222",
  whatsappNumber: "918070444222",
  whatsappHref:
    "https://wa.me/918070444222?text=Hello%20Suvidha%20Kitchen%20%26%20Interiors%2C%20I%20would%20like%20to%20enquire%20about%20an%20interior%20project.",
  email: "suvidhainterior01@gmail.com",
  emailHref: "mailto:suvidhainterior01@gmail.com",
  website: "https://suvidhainteriors.com/",
  social: {
    instagram: "https://www.instagram.com/suvidhainteriors_/",
    facebook: "https://www.facebook.com/suvidhainteriors",
  },
  // Thane studio address (only address)
  address: {
    studioLabel: "Thane Studio",
    line1: "Hafele, Shop No. 4, Bhavesh Plaza",
    line2: "Beside TJSB Bank, Khopat, opp. to Life line Hospital",
    city: "Thane 400601",
    full: "Hafele, Shop No. 4, Bhavesh Plaza, beside TJSB Bank, Khopat, opp. to Life line Hospital, Thane 400601.",
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=H%C3%A4fele+Studio+Partner+Suvidha+Kitchen+Interiors+Thane",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30142.523918282357!2d72.93413077431642!3d19.203259600000013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b9b1d0b886b9%3A0x5630c8efe67f021d!2sH%C3%A4fele%20Studio%20Partner%20-%20Suvidha%20Kitchen%20%26%20Interiors!5e0!3m2!1sen!2sus!4v1798709412720!5m2!1sen!2sus",
  hoursSummary: "Monday to Saturday, 10:00 AM to 7:00 PM",
  hours: [
    { day: "Monday", hours: "10:00 AM – 7:00 PM" },
    { day: "Tuesday", hours: "10:00 AM – 7:00 PM" },
    { day: "Wednesday", hours: "10:00 AM – 7:00 PM" },
    { day: "Thursday", hours: "10:00 AM – 7:00 PM" },
    { day: "Friday", hours: "10:00 AM – 7:00 PM" },
    { day: "Saturday", hours: "10:00 AM – 7:00 PM" },
    { day: "Sunday", hours: "By appointment" },
  ],
  ownerOverview:
    "Suvidha Kitchen & Interiors offers complete interior design solutions for residential and commercial spaces in Thane, Mulund, and across Mumbai. From modern home interiors and stylish bedrooms to custom furniture, wardrobes, and modular kitchens, we focus on creating beautiful and functional spaces with quality craftsmanship.",
  serviceAreas: ["Thane West", "Mulund West", "Mulund East", "Bhandup", "Powai", "Navi Mumbai"],
  leadershipNote:
    "Led by partners Sunil and Parag Kokate with an in-house team of carpenters, masons, electricians, painters, and plumbers.",
} as const;

export const SEED_PROJECTS: Project[] = [
  {
    id: "proj-living-dining-fluted-arches",
    title: "Living & Dining with Fluted Arches & Pooja Mandir",
    slug: "living-dining-fluted-arches",
    room_type: "Living & Dining",
    location_area: "Mulund West, Mumbai",
    scope: "Bespoke TV console, integrated pooja mandir, fluted wall arches, and warm ambient lighting",
    materials: ["Fluted wood panelling", "Veneer finish", "Warm LED cove lighting", "Matte laminate"],
    timeline: "10 weeks",
    summary:
      "A calm, sunlit living and dining space anchored by a custom entertainment wall, arched fluted panelling, and a dedicated pooja mandir.",
    featured: true,
    published: true,
    images: [
      {
        id: "img-1",
        project_id: "proj-living-dining-fluted-arches",
        storage_path: "/images/projects/living-dining-fluted-arches.jpg",
        alt_text: "Living and dining room featuring custom TV unit, pooja mandir, and fluted wall arches",
        image_type: "completed_work",
        sort_order: 1,
        width: 1920,
        height: 1080,
      },
    ],
  },
  {
    id: "proj-modular-kitchen-warm-led",
    title: "3 BHK White Modular Kitchen with Warm LED Accents",
    slug: "white-modular-kitchen-warm-led",
    room_type: "Modular Kitchen",
    location_area: "Mulund West, Mumbai",
    scope: "Full 3 BHK modular kitchen design, under-cabinet task lighting, toe-kick illumination, and tall pantry storage",
    materials: ["Acrylic matte shutters", "Quartz countertop", "Soft-close hardware", "Warm LED strips"],
    timeline: "6 weeks",
    summary:
      "A crisp white modular kitchen designed for daily Indian cooking, pairing seamless overhead storage with warm toe-kick and under-cabinet LEDs.",
    featured: true,
    published: true,
    images: [
      {
        id: "img-2",
        project_id: "proj-modular-kitchen-warm-led",
        storage_path: "/images/projects/modular-kitchen-warm-led.jpg",
        alt_text: "White modular kitchen with warm LED toe-kick and under-cabinet lighting",
        image_type: "completed_work",
        sort_order: 1,
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: "proj-contemporary-bedroom-backlit",
    title: "Contemporary Bedroom with Sculpted Backlit Headboard",
    slug: "contemporary-bedroom-backlit-headboard",
    room_type: "Bedroom",
    location_area: "Thane West",
    scope: "Feature headboard wall with organic backlit timber profile, bedside storage, and soft neutral finishes",
    materials: ["Natural oak veneer", "Concealed warm LED", "Upholstered bed frame", "Matte PU"],
    timeline: "5 weeks",
    summary:
      "An inviting contemporary bedroom centred on a sculpted wavy timber headboard with soft indirect lighting for relaxed evenings.",
    featured: true,
    published: true,
    images: [
      {
        id: "img-3",
        project_id: "proj-contemporary-bedroom-backlit",
        storage_path: "/images/projects/contemporary-bedroom-backlit-wood.jpg",
        alt_text: "Contemporary bedroom with organic wavy backlit wood headboard wall",
        image_type: "completed_work",
        sort_order: 1,
        width: 1500,
        height: 1200,
      },
    ],
  },
  {
    id: "proj-master-bedroom-blue-gold",
    title: "Master Bedroom with Blue & Brass Fluted Panelling",
    slug: "master-bedroom-blue-gold-fluted",
    room_type: "Bedroom",
    location_area: "Mulund – Thane Belt",
    scope: "Custom fluted headboard, full-height wardrobe, and built-in bay window seating with storage",
    materials: ["Fluted MDF panelling", "Brushed brass inlays", "Satin laminate", "Cushioned bay seating"],
    timeline: "7 weeks",
    summary:
      "A tailored master suite combining deep slate-blue fluted panelling, brass trim details, floor-to-ceiling wardrobes, and a sunlit window bench.",
    featured: true,
    published: true,
    images: [
      {
        id: "img-4",
        project_id: "proj-master-bedroom-blue-gold",
        storage_path: "/images/projects/master-bedroom-blue-gold-fluted.jpg",
        alt_text: "Master bedroom with blue and gold fluted headboard, wardrobe, and window seating",
        image_type: "completed_work",
        sort_order: 1,
        width: 1500,
        height: 1200,
      },
    ],
  },
  {
    id: "proj-balcony-vertical-garden",
    title: "Custom Balcony Retreat with Vertical Garden",
    slug: "custom-balcony-vertical-garden",
    room_type: "Balcony",
    location_area: "Mulund West, Mumbai",
    scope: "Weather-friendly wooden deck tiles, vertical green wall, custom swing chair, and cozy lighting",
    materials: ["Wooden deck tiles", "Artificial vertical greenery", "Woven swing chair", "Outdoor wall sconces"],
    timeline: "3 weeks",
    summary:
      "An apartment balcony transformed into a calm morning coffee corner with warm timber-look flooring, greenery, and a suspended swing.",
    featured: true,
    published: true,
    images: [
      {
        id: "img-5",
        project_id: "proj-balcony-vertical-garden",
        storage_path: "/images/projects/custom-balcony-vertical-garden.jpg",
        alt_text: "Custom apartment balcony with swing chair, vertical garden, and wooden tile flooring",
        image_type: "completed_work",
        sort_order: 1,
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: "proj-commercial-office-sage",
    title: "Studio & Commercial Office with Sage Fluted Partition",
    slug: "commercial-office-sage-fluted",
    room_type: "Commercial",
    location_area: "Mulund West, Mumbai",
    scope: "Workstation layout, acoustic wood-slat ceiling, sage fluted glass-and-timber partition, and task lighting",
    materials: ["Sage fluted panelling", "Timber ceiling slats", "Clear glass partition", "Compact laminate desks"],
    timeline: "8 weeks",
    summary:
      "A productive commercial studio balancing open workstation flow with a sage fluted partition and warm wood ceiling treatment.",
    featured: true,
    published: true,
    images: [
      {
        id: "img-6",
        project_id: "proj-commercial-office-sage",
        storage_path: "/images/projects/commercial-office-sage-fluted.jpg",
        alt_text: "Commercial office interior featuring workstations, wood ceiling, and sage fluted partition",
        image_type: "completed_work",
        sort_order: 1,
        width: 1500,
        height: 1200,
      },
    ],
  },
];

export const SEED_SERVICES: Service[] = [
  {
    id: "srv-home-interiors",
    name: "Home Interiors",
    slug: "home-interiors",
    summary: "Complete 1, 2, and 3 BHK home interiors shaped around how your family lives.",
    description:
      "From space planning and 3D visualisation to lighting, false ceilings, and material selection, we design calm, practical homes tailored to your layout and budget.",
    highlights: [
      "Detailed 3D designs before site execution begins",
      "Living, dining, bedroom, pooja unit, and balcony planning",
      "Vastu-conscious layouts and smart storage optimisation",
    ],
    sort_order: 1,
    published: true,
  },
  {
    id: "srv-modular-kitchens",
    name: "Modular Kitchens",
    slug: "modular-kitchens",
    summary: "Ergonomic L-shaped, U-shaped, parallel, and island kitchens built for Indian cooking.",
    description:
      "We plan every drawer, corner unit, appliance bay, and task light around daily workflow—using moisture-resistant boards and trusted hardware.",
    highlights: [
      "Custom ergonomics for prep, cooking, and wet zones",
      "Branded soft-close channels, hinges, and tall pantry units",
      "Durable quartz/granite counters and easy-clean finishes",
    ],
    sort_order: 2,
    published: true,
  },
  {
    id: "srv-furniture",
    name: "Custom Furniture",
    slug: "furniture",
    summary: "Made-to-measure wardrobes, TV consoles, study units, and upholstered beds.",
    description:
      "Off-the-shelf furniture rarely fits Mumbai apartments cleanly. Our in-house carpentry team crafts built-in pieces that use every inch without crowding the room.",
    highlights: [
      "Floor-to-ceiling sliding and hinged wardrobes",
      "Fluted TV units, bay window seating, and study desks",
      "Coordinated veneers, laminates, and brass accents",
    ],
    sort_order: 3,
    published: true,
  },
  {
    id: "srv-turnkey",
    name: "Turnkey Projects",
    slug: "turnkey",
    summary: "Single-point execution covering civil, plumbing, electrical, painting, and carpentry.",
    description:
      "We take full responsibility from bare shell or renovation teardown to final handover, coordinating our own civil, electrical, plumbing, and finishing teams.",
    highlights: [
      "In-house carpenters, masons, electricians, plumbers, and painters",
      "Transparent milestone updates and site supervision",
      "Commercial offices and complete residential renovations",
    ],
    sort_order: 4,
    published: true,
  },
];

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: "test-madhuri-jog",
    client_display_name: "Madhuri Jog",
    quote:
      "Our experience was really fantastic. We got a really cooperative team at Suvidha Interiors who helped us build our dream home.",
    project_id: null,
    project_label: "Full Home Interiors",
    rating: 5,
    location_area: "Mulund – Thane",
    consent: true,
    published: true,
  },
  {
    id: "test-sahil-tambe",
    client_display_name: "Sahil Tambe",
    quote:
      "I am so glad I decided to work with Suvidha Interior for my modular kitchen renovation. From initial consultation to final touches, they were professional, efficient, and creative.",
    project_id: "proj-modular-kitchen-warm-led",
    project_label: "Modular Kitchen Renovation",
    rating: 5,
    location_area: "Thane",
    consent: true,
    published: true,
  },
  {
    id: "test-pritam-kanagale",
    client_display_name: "Pritam Kanagale",
    quote:
      "Our balcony was designed and executed by Suvidha Interiors. Everything was delivered on time and professionally done by Sunil, Parag, and Team Suvidha.",
    project_id: "proj-balcony-vertical-garden",
    project_label: "Custom Balcony",
    rating: 5,
    location_area: "Mulund West",
    consent: true,
    published: true,
  },
  {
    id: "test-sashikala-gopimohan",
    client_display_name: "Sashikala Gopimohan",
    quote:
      "Our home interiors got a beautiful makeover thanks to the creative efforts of Team Suvidha, who also have a solid team for civil work, carpentry, and plumbing.",
    project_id: null,
    project_label: "Home Makeover",
    rating: 5,
    location_area: "Mumbai",
    consent: true,
    published: true,
  },
  {
    id: "test-kunaal-gaikwad",
    client_display_name: "Kunaal Gaikwad",
    quote:
      "Mr. Parag Kokate has tremendous clarity of thought and patiently listened to our feedback. Thanks to his ideas for utilizing space, our home now feels spacious and organized.",
    project_id: null,
    project_label: "Full Flat Renovation",
    rating: 5,
    location_area: "Mulund – Thane",
    consent: true,
    published: true,
  },
  {
    id: "test-deepak-rane",
    client_display_name: "Deepak Rane",
    quote:
      "Suvidha Interiors designed our kitchen. The designer's vision and attention to detail transformed the space into a beautiful and functional area we love.",
    project_id: null,
    project_label: "Modular Kitchen",
    rating: 5,
    location_area: "Mulund",
    consent: true,
    published: true,
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Studio visit & brief",
    description:
      "Meet us at our Thane studio, or book a site visit to discuss your home layout, priorities, and budget.",
  },
  {
    step: "02",
    title: "Layout & 3D design",
    description:
      "We prepare space-optimised floor plans and 3D views so you can review finishes, lighting, and storage before work starts.",
  },
  {
    step: "03",
    title: "Material selection",
    description:
      "Choose laminates, veneers, quartz, and hardware together with clear scope and timeline commitments.",
  },
  {
    step: "04",
    title: "Turnkey execution & handover",
    description:
      "Our supervised in-house team handles civil, carpentry, electrical, plumbing, and finishing through to final handover.",
  },
] as const;
