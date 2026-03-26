export const client = {
  // Business Details
  name: "Garden Geeks",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Truro.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "01872 274745",
  email: "",
  website: "",

  // Location
  address: "Truro",
  city: "Truro",
  county: "",
  postcode: "",
  basedIn: "Truro",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "7",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Lisa Potts", rating: 5, text: "Visited today, made a special trip to go there whilst on holiday. A beautiful shop full of planty treasures. Well worth a visit. Came home with a hoya ", date: "6 months ago" },
    { name: "Jaslene Campos", rating: 5, text: "I highly recommend garden geeks!!  When our installers arrived they were professional, and we knew exactly what to …  ", date: "2 years ago" },
    { name: "Abby Cook", rating: 5, text: "Wonderful shop with an amazing range of plants and decor, loved looking around and will treasure my purchases, just wish I lived nearer so i could have bought more plants! ", date: "3 years ago" },
    { name: "C R", rating: 5, text: "Lovely little store in Truro for everything for the indoor gardener or gardening related gifts. Indoor gardening kits, house plants and all sorts of gifts, this place is really worth a visit. ", date: "3 years ago" },
    { name: "brandon noonan", rating: 5, text: "Amazing shop  and a true houseplant jungle and members of the Facebook group houseplants of Plymouth get 10% here ", date: "2 years ago" },
    { name: "Alan Ash", rating: 5, text: "Great little garden shop staff very helpful and the shop is amazing to look around fully recommended for a visit ", date: "3 years ago" },
    { name: "karl juxon", rating: 5, text: "Absolutely beautiful shop very nice with great plants 🪴 😀 … ", date: "2 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Garden Geeks | Landscaper in Truro",
    description: "Professional landscaper in Truro. 5.0-star rated on Google. Call for a free quote.",
  },
};
