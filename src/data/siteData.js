import { FaSoap, FaTint, FaCouch, FaWind, FaShieldAlt, FaGem, FaCogs, FaCarSide, FaTruckPickup } from "react-icons/fa";

const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const business = {
  name: "AutoSpa",
  tagline: "Get in... Get clean",
  address: "Vayilliamkunnu Jn, Kadampazhipuram, Keralam 678633",
  phone: "9400677565",
  phone2: "8113077565",
  tel: "tel:+919400677565",
  whatsapp: "https://wa.me/919400677565",
  email: "autospaktpm@gmail.com",
  instagram: "https://www.instagram.com/autospa_kadampazhipuram/",
  facebook: "https://www.facebook.com/p/Auto-Spa-Kadampazhipuram-100063855168814/",
  maps: "https://maps.app.goo.gl/TAsmyCAtGCX5uH8H7",
  mapEmbed: "https://www.google.com/maps?q=Autospa+Kadampazhipuram+Palakkad&output=embed",
  rating: "4.4",
  reviews: "57",
  logo: "/assets/logo.jpg",
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export const hours = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => ({
  day: d,
  time: "9 AM – 7 PM",
}));

export const images = {
  hero: u("photo-1601362840469-51e4d8d58785", 1800),
  about: u("photo-1520340356584-f9917d1eea6f", 1000),
  interior: u("photo-1544636331-e26879cd4d9b"),
  detail: u("photo-1605515298946-d062f2e9da53"),
  red: u("photo-1552519507-da3b142c6e3d"),
  wash: u("photo-1607860108855-64acf2078ed9"),
  car: u("photo-1492144534655-ae79c964c9d7"),
  dark: u("photo-1503376780353-7e6692767b70"),
  cta: u("photo-1619405399517-d7fce0f13302", 1600),
};

export const services = [
  { icon: FaSoap, title: "Foam Washing", img: images.wash, text: "Thick, pH-balanced foam lifts dirt, bird droppings and road film without scratching the paint. We pre-rinse, foam, soak and hand wash so grit never gets dragged across the body.", points: ["pH-balanced shampoo", "Pre-rinse and soak", "Scratch-safe hand wash"] },
  { icon: FaTint, title: "Water Service", img: "/assets/water.jpg", text: "A full-body rinse followed by a careful hand finish. Wheels, arches, glass and door shuts are all covered, so you drive out with a spotless, streak-free shine.", points: ["Wheels and arches", "Glass and mirrors", "Streak-free dry"] },
  { icon: FaCouch, title: "Interior Cleaning", img: "/assets/interior.jpg", text: "Seats, dashboard, door panels, roof lining and carpets are cleaned with products that are safe for fabric, leather and plastics, until the cabin feels fresh and new.", points: ["Seats and carpets", "Dashboard and panels", "Fabric and leather safe"] },
  { icon: FaWind, title: "Vacuuming", img: "/assets/vaccuming.jpg", text: "Deep vacuuming of floor mats, seats, gaps and the boot pulls out dust, sand and crumbs that normal cleaning leaves behind.", points: ["Mats and seats", "Boot and gaps", "Dust and sand removal"] },
  { icon: FaShieldAlt, title: "Underbody Coating", img: "/assets/Underbody.jpg", text: "A protective coating on the chassis guards against rust, water splash and stone chips. It is especially useful through the Kerala monsoon and on rough roads.", points: ["Rust protection", "Water and mud barrier", "Quieter ride"] },
  { icon: FaGem, title: "Teflon Coating", img: "/assets/Teflon.jpg", text: "A glossy protective layer that repels water and dirt and keeps paint looking brighter for longer, with a deep shine that makes regular washing quicker.", points: ["Water-repellent gloss", "Brighter paint", "Easier washing"] },
  { icon: FaCogs, title: "Engine Steam Wash", img: "/assets/Engine.jpg", text: "Controlled steam cleaning removes oil, grease and grime from the engine bay without harsh chemicals, leaving it tidy and easier to inspect.", points: ["Grease removal", "Chemical-light", "Cleaner engine bay"] },
  { icon: FaCarSide, title: "Ceramic Coating", img: "/assets/Ceramic.jpg", text: "Long-lasting ceramic protection with deep gloss. It shields paint from UV, stains and light wear, and makes the car noticeably easier to keep clean.", points: ["UV and stain defence", "Deep, lasting gloss", "Long-term protection"] },
];

export const steps = [
  { title: "Drive in or book pickup", text: "Visit us at Vayilliamkunnu Jn or call to arrange pickup and drop." },
  { title: "Pre-wash and foam", text: "We rinse off loose dirt, then cover the car in foam." },
  { title: "Clean inside and out", text: "Hand wash, vacuuming and interior cleaning by our team." },
  { title: "Finish and handover", text: "Final dry, shine check and your car back, ready to go." },
];

export const reasons = [
  "Pickup and drop facility available",
  "Quality products, safe for paint and interiors",
  "Open all 7 days, 9 AM to 7 PM",
  "Coatings that protect long after the wash",
];

export const faqs = [
  { q: "How often should I get my car washed?", a: "To keep your car in good condition for years, wash it at least once in two weeks." },
  { q: "Does a car wash remove all types of stains?", a: "It depends on how quickly you get the car washed. Stains left for too long are harder to remove." },
  { q: "How long does a car wash take?", a: "It depends on the type of stain and the services you choose. Call us and we will give you a time estimate." },
  { q: "Do you offer pickup and drop?", a: "Yes. Pickup and drop is available. Call or WhatsApp us to arrange it." },
];

export const gallery = [
  { src: images.wash, cat: "Washing", alt: "Foam wash on a car" },
  { src: images.hero, cat: "Washing", alt: "Car being washed" },
  { src: images.interior, cat: "Interior", alt: "Clean car interior" },
  { src: images.detail, cat: "Interior", alt: "Detailing close-up" },
  { src: images.red, cat: "Coating", alt: "Glossy red car" },
  { src: images.dark, cat: "Coating", alt: "Coated dark car" },
  { src: images.car, cat: "Washing", alt: "Clean car outdoors" },
  { src: images.cta, cat: "Coating", alt: "Car shine finish" },
];

export const aboutStats = [
  { value: "8", label: "Car care services" },
  { value: "7", label: "Days open every week" },
  { value: `${business.rating}/5`, label: "Customer rating" },
];

export const serviceNotes = [
  { title: "Paint-safe products", text: "Every wash uses quality, pH-balanced products chosen to protect paint, plastics and interiors." },
  { title: "Careful hand finishing", text: "Machines do the heavy lifting, but the final touch is always by hand, panel by panel." },
  { title: "Honest advice", text: "Not sure whether you need a wash, a coating or both? Call us and we will tell you what your car actually needs." },
];

export const galleryNotes = {
  All: "Every finish from our bay in one place: washes, interiors and protective coatings.",
  Washing: "Foam washes and hand finishes that lift dirt and road film without touching the paint's shine.",
  Interior: "Seats, dashboards and carpets cleaned until the cabin looks and smells fresh again.",
  Coating: "Teflon and ceramic coatings that bring out deep gloss and keep it there.",
};

/* Instagram reels (id = the part after /reel/ in the link) */
export const reels = [
  { id: "DeiZIGfST5f", title: "AutoSpa reel 1", label: "Foam wash" },
  { id: "DWOqRyJkuLU", title: "AutoSpa reel 2", label: "Deep clean" },
  { id: "DdmVBvaSz8r", title: "AutoSpa reel 3", label: "Shine finish" },
  { id: "DcmuaSjSsmF", title: "AutoSpa reel 4", label: "Coating" },
];

export const instaPoints = [
  "Real washes from our own bay",
  "Foam, interior and coating finishes",
  "New videos posted regularly",
];

export const aboutValues = [
  { icon: FaShieldAlt, title: "Paint-safe care", text: "pH-balanced products and scratch-safe hand washing protect your paint, plastics and upholstery on every visit." },
  { icon: FaGem, title: "Finish that lasts", text: "Teflon and ceramic coatings add deep gloss and protection that keeps working long after the wash." },
  { icon: FaTruckPickup, title: "Convenience first", text: "Open all 7 days, with pickup and drop available when you cannot make it to the bay." },
];

export const aboutStory = [
  "AutoSpa in Kadampazhipuram, Palakkad, looks after cars with exterior washing, interior cleaning, engine steam wash and protective coatings. Our team uses quality products and careful hand work, so your car looks good and holds its value.",
  "We started with a simple idea: a car wash should leave your car better than a quick rinse ever could. That means pre-washing before the foam, never dragging dirt across the paint, and finishing every panel by hand.",
  "From daily commuters to family cars and weekend favourites, we treat every vehicle the same way: with patience, the right products and an honest opinion on what it actually needs.",
];
