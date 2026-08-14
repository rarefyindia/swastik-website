// Central content source for the Swastik Foods Machinery website.
// Update copy, stats, products and contact details here — components read from this file.

// Turns "RR-500 Chapati Making Machine" into "rr-500-chapati-making-machine"
// so every image filename can be derived consistently from its name.
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const company = {
  name: "Swastik Foods Machinery",
  tagline: "India's Original Roti Making Machine Manufacturer",
  founded: "15+ years ago",
  address: "Near Narayana e-Techno School, Panchsheel Nagar, Lohagal, Ajmer, Rajasthan 305001",
  city: "Ajmer",
  state: "Rajasthan",
  country: "India",
  mapEmbedSrc:
    "https://www.google.com/maps?q=Narayana+e-Techno+School+Panchsheel+Nagar+Lohagal+Ajmer+Rajasthan+305001&output=embed",
  contact: {
    phone1: "9773384302",
    phone2: "9773384303",
    whatsapp: "9773384302",
    instagram: "@swastikfoodsmachinery",
  },
  stats: [
    { value: 15, suffix: "+", label: "Years Experience" },
    { value: 10000, suffix: "+", label: "Machines Installed" },
    { value: 25, suffix: "+", label: "States Covered" },
    { value: 50, suffix: "+", label: "Products" },
  ],
  certifications: [
    { name: "ISO 9001:2015", desc: "Quality Management System certified for consistent manufacturing standards." },
    { name: "RITES Certified", desc: "Independently inspected and verified by RITES Ltd." },
    { name: "NABL Certified", desc: "Testing processes accredited under the National Accreditation Board." },
    { name: "OEM Certified", desc: "Recognised as an Original Equipment Manufacturer." },
  ],
  serviceCenters: [
    { name: "Ajmer (HQ)", address: "Near Narayana e-Techno School, Panchsheel Nagar, Lohagal, Ajmer, Rajasthan 305001" },
    { name: "Mumbai", address: "Regional service & spares support" },
    { name: "Kolkata", address: "Regional service & spares support" },
  ],
  international: ["United States", "Canada", "And More"],
  founder: {
    name: "Mr. Manish Sharma",
    title: "Founder & Managing Director",
    image: "/images/founder/manish-sharma.jpg",
    bio: [
      "Mr. Manish Sharma founded Swastik Foods Machinery over 15 years ago with a simple goal: build roti-making machines that Indian kitchens could actually rely on, day after day, at scale.",
      "What started as a small workshop in Ajmer has grown into a full manufacturing operation trusted by temples, defence kitchens, hotels and food businesses across the country.",
      "He continues to lead product design and quality control personally, insisting that every machine leaving the factory is tested before it's dispatched.",
    ],
  },
  team: {
    total: 40,
    // TODO: Replace the placeholder entries below with real names, roles and photos.
    // Add the matching image to /public/images/team/ using the slugified name,
    // e.g. "Ramesh Kumar" -> /images/team/ramesh-kumar.jpg
    leadership: [
      { name: "Mr. Manish Sharma", role: "Founder & MD", image: "/images/team/manish.jpg" },
      { name: "Atul Sir", role: "General Manager", image: "/images/team/atul.jpg" },
      { name: "Team Member 3", role: "Sales Head" },
      { name: "Team Member 4", role: "Sales Executive" },
      { name: "Team Member 5", role: "Sales Executive" },
      { name: "Team Member 6", role: "Technical Head" },
      { name: "Team Member 7", role: "Service Engineer" },
      { name: "Team Member 8", role: "Factory Supervisor" },
      { name: "Team Member 9", role: "Fabrication Lead" },
      { name: "Team Member 10", role: "Quality Control" },
      { name: "Team Member 11", role: "Accounts Manager" },
      { name: "Team Member 12", role: "Operations" },
    ],
    departments: [
      { label: "Sales", count: 5 },
      { label: "Technical", count: 5 },
      { label: "Factory", count: 20 },
      { label: "Accounts", count: 1 },
    ],
  },
  sisterCompany: {
    name: "Sarveshwar Machinery & Tools",
    founded: 2001,
    specialization: "Large Kitchen Machinery",
    location: "Ajmer, Rajasthan",
  },
};

export const famousClients = {
  religious: [
    { name: "Ram Mandir", location: "Ayodhya" },
    { name: "Golden Temple", location: "Amritsar" },
    { name: "Khatu Shyam Mandir", location: "Rajasthan" },
    { name: "ISKCON", location: "Pan India" },
  ],
  defence: [
    { name: "Indian Army", location: "Military Kitchens" },
    { name: "Bhartiya Vayu Sena", location: "Air Force" },
    { name: "NALCO", location: "National Aluminium Co." },
  ],
  industrial: [
    { name: "Tata Steel", location: "Industrial Canteen" },
    { name: "Haldiram's", location: "Food Processing" },
  ],
  hospitality: [
    { name: "TAJ Hotels", location: "Luxury Hospitality" },
    { name: "Clarks Resort", location: "Premium Hospitality" },
    { name: "Platinum Hotel", location: "Hotel Kitchen" },
  ],
};

export const productCategories = [
  {
    id: "roti",
    name: "Roti Making Machines",
    machines: [
      { name: "RR-300 Chapati Making Machine", capacity: "300 Rotis/hr", specs: "Food Grade SS304 | 3 Layer Heating | LPG" },
      { name: "RR-500 Chapati Making Machine", capacity: "500 Rotis/hr", specs: "Food Grade SS304 | 3 Layer Heating | 1–1.5 Kg LPG/hr | 220V" },
      { name: "RR-700 Chapati Making Machine", capacity: "700 Rotis/hr", specs: "Food Grade SS304 | 3 Layer Heating | 1.5 Kg LPG/hr | 220V" },
      { name: "RR-1000 Chapati Making Machine", capacity: "1000 Rotis/hr", specs: "Food Grade SS304 | 3 Layer Heating | Industrial Scale" },
      { name: "RR-2000 Chapati Making Machine", capacity: "2000 Rotis/hr", specs: "Food Grade SS304 | Heavy Industrial | Large Scale" },
      { name: "HRR-1000 Chapati Making Machine", capacity: "1000 Rotis/hr", specs: "Food Grade SS304 | Premium High Range Series" },
      { name: "Chapati Pressing Machine", capacity: "High Speed", specs: "Food Grade SS304 | Commercial Use" },
    ],
  },
  {
    id: "dough",
    name: "Dough Machines",
    machines: [
      { name: "2-in-1 Dough Kneader + Ball Cutter", capacity: "2000+ Balls/hr | 15 Kg Dough", specs: "Digital Counter Screen | Food Grade SS304 | Godrej Motor" },
      { name: "Ball Cutting Machine", capacity: "2000+ Balls/hr", specs: "Food Grade SS304 | Digital Counter" },
      { name: "2 KG Domestic Dough Kneader", capacity: "2 Kg", specs: "Domestic Use" },
      { name: "5 KG Dough Kneader", capacity: "5 Kg", specs: "Commercial Use" },
      { name: "5 KG Dough Kneader Deluxe", capacity: "5 Kg", specs: "Deluxe Model" },
      { name: "10 KG Dough Kneader", capacity: "10 Kg", specs: "Commercial Use" },
      { name: "10 KG Dough Kneader Deluxe", capacity: "10 Kg", specs: "Deluxe Model" },
      { name: "15 KG Dough Kneader", capacity: "15 Kg", specs: "Commercial Use" },
      { name: "15 KG Dough Kneader Deluxe", capacity: "15 Kg", specs: "Deluxe Model" },
      { name: "20/25 KG Dough Kneader", capacity: "20–25 Kg", specs: "Industrial Use" },
      { name: "30 KG Dough Kneader", capacity: "30 Kg", specs: "Heavy Industrial" },
      { name: "50 KG Dough Kneader", capacity: "50 Kg", specs: "Maximum Capacity" },
      { name: "15-25 KG Dough Kneader Rectangle", capacity: "15–25 Kg", specs: "Rectangle Shape" },
    ],
  },
  {
    id: "chips",
    name: "Potato & Banana Chips Machinery",
    machines: [
      { name: "Potato Peeler Machine", specs: "Automatic Peeling | Commercial" },
      { name: "Manual Potato Chips Machine", specs: "Manual Operation" },
      { name: "Automatic Potato Chips Machine", specs: "High Speed | Automatic" },
      { name: "2-in-1 Banana & Potato Chips Machine", specs: "Dual Purpose" },
      { name: "Oil or Hydro Dryer Machine", specs: "Commercial Use" },
      { name: "Coating Pan / Flavoring Machine", specs: "Commercial Use" },
      { name: "Band Sealer Machine with Nitrogen Flushing", specs: "Packaging" },
    ],
  },
  {
    id: "farsan",
    name: "Farsan & Namkeen Machinery",
    machines: [
      { name: "Besan Mixer Machine", specs: "Commercial Use" },
      { name: "Namkeen Machine", specs: "Commercial Use" },
      { name: "Nylon Sev Machine", specs: "High Speed" },
      { name: "Electric Batch Fryer", specs: "Commercial Use" },
      { name: "Oil or Hydro Dryer Machine Tilting", specs: "Tilting Model" },
      { name: "Masala / Namkeen Mixer Machine", specs: "Commercial Use" },
      { name: "Continuous Band Sealer Machine", specs: "Packaging" },
      { name: "Fafda Machine", specs: "Commercial Use" },
    ],
  },
  {
    id: "garlic",
    name: "Garlic Processing Machinery",
    machines: [
      { name: "Garlic Bulb Breaker Machine", specs: "Automatic | Commercial" },
      { name: "Small Garlic Peeler Machine", specs: "Automatic Peeling" },
      { name: "Chutney Machine / Paste Making Machine", specs: "Commercial Use" },
    ],
  },
  {
    id: "juicer",
    name: "Juicer Machinery",
    machines: [
      { name: "Multi Juicer Machine", specs: "Multi Fruit | High Speed" },
      { name: "Sugarcane Juicer Machine", specs: "Commercial | Heavy Duty" },
      { name: "Fruit Juicer Machine", specs: "Commercial Use" },
      { name: "Mango Pulp Machine", specs: "Commercial Use" },
    ],
  },
  {
    id: "hotel",
    name: "Hotel & Catering Machinery",
    machines: [
      { name: "Gravy Machine", specs: "High Capacity | Commercial" },
      { name: "Cabbage Cutting Machine", specs: "High Speed" },
      { name: "Onion Slicer Machine", specs: "Commercial Use" },
      { name: "Vegetable Cutting Machine", specs: "Multi Purpose | High Speed" },
      { name: "Vegetable Chopper Machine", specs: "Commercial Use" },
      { name: "Onion / Chili Cutting Machine", specs: "Commercial Use" },
      { name: "Kadukas Machine", specs: "Commercial Use" },
      { name: "Salad Cutting Machine", specs: "High Speed" },
      { name: "Heavy Duty Mixer Grinder", specs: "Commercial Use" },
    ],
  },
  {
    id: "grinding",
    name: "Grinding & Pulveriser Machinery",
    machines: [
      { name: "1 HP Pulveriser", specs: "1 HP Motor | Commercial" },
      { name: "2 HP Pulveriser", specs: "2 HP Motor | Commercial" },
      { name: "3 HP Pulveriser", specs: "3 HP Motor | Commercial" },
      { name: "5 HP Pulveriser", specs: "5 HP Motor | Industrial" },
      { name: "Instant Dry Grinder 400gm", specs: "400gm Capacity" },
      { name: "Instant Dry Grinder 1000gm", specs: "1000gm Capacity" },
      { name: "Instant Dry Grinder 2000gm", specs: "2000gm Capacity" },
      { name: "Instant Dry Grinder 3000gm", specs: "3000gm Capacity" },
    ],
  },
  {
    id: "oil",
    name: "Oil Mill Machinery",
    machines: [
      { name: "400 Watt Oil Press Machine", specs: "Cold Press | 400W" },
      { name: "1200 Watt Oil Press Machine", specs: "Cold Press | 1200W" },
      { name: "2000 Watt Oil Press Machine", specs: "Cold Press | 2000W" },
    ],
  },
  {
    id: "snacks",
    name: "Snacks & Fast Food Machinery",
    machines: [
      { name: "Idly / Dhokla Steamer", specs: "Commercial Use" },
      { name: "Khaman Dhokla Steamer", specs: "Commercial Use" },
      { name: "Samosa Patti Machine", specs: "High Speed | Commercial" },
      { name: "French Fry Cutting Machine Manual", specs: "Manual Operation" },
      { name: "French Fries Cutting Machine Electric", specs: "Electric | High Speed" },
      { name: "Manual Machurian Machine", specs: "Manual Operation" },
      { name: "Electric Pizza Oven", specs: "Commercial | High Temp" },
      { name: "Sandwich Griller", specs: "Commercial Use" },
      { name: "Sandwich Toaster", specs: "Commercial Use" },
      { name: "Deep Fryer", specs: "Commercial Use" },
      { name: "Electric Kadai", specs: "Commercial Use" },
      { name: "Dosa Bhatti", specs: "Commercial Use" },
      { name: "Chapati Bhatti", specs: "Commercial Use" },
      { name: "Gas Range", specs: "Commercial Use" },
      { name: "Bain Marie", specs: "Commercial Use" },
    ],
  },
  {
    id: "dairy",
    name: "Dairy Equipment",
    machines: [
      { name: "Gulab Jamun Machine", specs: "Automatic | Commercial" },
      { name: "Besan Laddu Machine", specs: "Commercial Use" },
      { name: "Kaju Musti Machine", specs: "Commercial Use" },
      { name: "Halwa Machine", specs: "Commercial Use" },
      { name: "Kaju Paste Machine", specs: "Commercial Use" },
      { name: "Khoya Machine", specs: "High Capacity | Commercial" },
      { name: "Dry Fruit Slicer Machine", specs: "Commercial Use" },
      { name: "Dry Fruit Tukda Machine", specs: "Commercial Use" },
      { name: "Dry Fruit Powder Machine", specs: "Commercial Use" },
      { name: "Peanut Butter Machine", specs: "Commercial Use" },
      { name: "Roasting Machine", specs: "Commercial Use" },
      { name: "Papad Rolling Machine", specs: "Commercial Use" },
      { name: "Valona / Madhani Machine", specs: "Commercial Use" },
    ],
  },
  {
    id: "imported",
    name: "Imported Machinery",
    machines: [
      { name: "Electric Sandwich Griller", specs: "Imported | Commercial" },
      { name: "Electric Bread Toaster", specs: "Imported | Commercial" },
      { name: "JTC Electric Blender", specs: "Imported | High Power" },
      { name: "Electric Popcorn Machine", specs: "Imported | Commercial" },
      { name: "Electric Food Warming Showcase", specs: "Imported | Commercial" },
      { name: "Electric Juice Dispenser", specs: "Imported | Commercial" },
      { name: "Electric Soup Pot", specs: "Imported | Commercial" },
      { name: "Planetary Mixer", specs: "Imported | Multi Speed" },
    ],
  },
];

// Flat list with category tagged on, plus stable IDs — used by Products page + modal
export const allProducts = productCategories.flatMap((cat) =>
  cat.machines.map((m, i) => ({
    id: `${cat.id}-${i}`,
    categoryId: cat.id,
    categoryName: cat.name,
    ...m,
  }))
);

export const featuredProductNames = [
  "RR-500 Chapati Making Machine",
  "RR-700 Chapati Making Machine",
  "2-in-1 Dough Kneader + Ball Cutter",
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/why-swastik", label: "Why Swastik" },
  { to: "/about", label: "About Us" },
  { to: "/achievements", label: "Achievements" },
  { to: "/blog", label: "Blog" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
];

export const blogPosts = [
  {
    id: 1,
    title: "5 Signs Your Restaurant Kitchen Is Ready for a Roti Making Machine",
    category: "Kitchen Automation",
    excerpt: "If your team is hand-rolling more than a few hundred rotis a day, here's how to know it's time to automate.",
    date: "July 2026",
    readTime: "4 min read",
  },
  {
    id: 2,
    title: "RR-500 vs RR-700: Which Chapati Machine Fits Your Volume?",
    category: "Machine Tips",
    excerpt: "A practical breakdown of capacity, fuel use and footprint to help you pick the right model for your kitchen.",
    date: "June 2026",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Starting a Food Business? Here's the Machinery You Actually Need First",
    category: "Food Business",
    excerpt: "Not every kitchen needs everything on day one. A realistic starter list for new food businesses.",
    date: "June 2026",
    readTime: "5 min read",
  },
  {
    id: 4,
    title: "Daily & Weekly Maintenance Checklist for SS304 Kitchen Machines",
    category: "Maintenance",
    excerpt: "Simple habits that add years to the life of your dough kneader, chips machine and more.",
    date: "May 2026",
    readTime: "3 min read",
  },
  {
    id: 5,
    title: "What ISO 9001:2015 Certification Actually Means for Machine Buyers",
    category: "Kitchen Automation",
    excerpt: "Beyond the certificate on the wall — what the standard requires and why it matters for reliability.",
    date: "May 2026",
    readTime: "4 min read",
  },
  {
    id: 6,
    title: "Setting Up a Community Kitchen? What Large Institutions Should Know",
    category: "Food Business",
    excerpt: "Lessons from equipping religious institutions and defence kitchens at scale.",
    date: "April 2026",
    readTime: "5 min read",
  },
];

export const jobOpenings = [
  {
    id: 1,
    title: "Sales Executive",
    type: "Full Time",
    location: "Ajmer, Rajasthan",
    department: "Sales",
  },
  {
    id: 2,
    title: "Service Technician",
    type: "Full Time",
    location: "Mumbai",
    department: "Technical",
  },
  {
    id: 3,
    title: "Factory Fabricator (SS304)",
    type: "Full Time",
    location: "Ajmer, Rajasthan",
    department: "Factory",
  },
  {
    id: 4,
    title: "Accounts Executive",
    type: "Part Time",
    location: "Ajmer, Rajasthan",
    department: "Accounts",
  },
];

export default company;
