import { Service, Expert, Product, PortfolioItem, Testimonial } from "./types";
import saloonImage from "../public/images/salon.jpeg";
import saloonImage2 from "../public/images/salon2.jpeg";
import saloonImage3 from "../public/images/salon3.jpeg";
import saloonImage4 from "../public/images/salon4.jpeg";


const LOCAL_IMAGES = [saloonImage, saloonImage2, saloonImage3, saloonImage4];

const getLocalImage = (index: number) => LOCAL_IMAGES[index % LOCAL_IMAGES.length];

export const SERVICES: Service[] = [
  {
    id: "hair-1",
    name: "Couture Women's Haircut",
    category: "cut-style",
    duration: "75 Mins",
    price: 140,
    description: "A tailored design ritual commencing with a deep luxury wash, custom head massage, precise texturizing cut, and a signature high-velocity blow dry.",
    iconName: "Scissors",
    imageUrl: getLocalImage(0),
    bestFor: "Signature style transformation & custom face framing."
  },
  {
    id: "hair-2",
    name: "Executive Men's Haircut",
    category: "grooming",
    duration: "45 Mins",
    price: 75,
    description: "A premium scissor-and-clipper haircut, including a hot towel neck service, revitalizing tea-tree wash, and expert clay-styling consultation.",
    iconName: "Scissors",
    imageUrl: getLocalImage(1),
    bestFor: "Sharp lines, classic fades, and clean texturizing."
  },
  {
    id: "hair-3",
    name: "Designer Kids Haircut",
    category: "cut-style",
    duration: "30 Mins",
    price: 50,
    description: "A friendly, playful hair styling experience tailored specifically for young clients. Includes a gentle wash and stylish kid-friendly detailing.",
    iconName: "Scissors",
    imageUrl: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80",
    bestFor: "Gentle grooming & stylish ease for children under 12."
  },
  {
    id: "hair-4",
    name: "Botanical Restorative Wash",
    category: "cut-style",
    duration: "25 Mins",
    price: 40,
    description: "A purifying, luxury hair bath using premium sulfate-free botanical cleansers and custom acupressure techniques to release scalp tension.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(3),
    bestFor: "Deep scalp clarification, product detox, and ultimate relaxation."
  },
  {
    id: "hair-5",
    name: "Editorial Blow Dry & Styling",
    category: "cut-style",
    duration: "45 Mins",
    price: 65,
    description: "A luxury round-brush blowout styling ritual. Includes thermal heat-shaping to create massive volume, bounce, and a long-lasting velvet sheen.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(0),
    bestFor: "Weekend dinners, high-profile meetings, or special galas."
  },
  {
    id: "hair-6",
    name: "Bespoke Thermal Styling",
    category: "cut-style",
    duration: "60 Mins",
    price: 85,
    description: "Glamour-focused iron work using specialized Dyson thermal tools to create soft beachy waves, glossy flat-iron locks, or structured vintage pin-curls.",
    iconName: "Sparkles",
    imageUrl: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    bestFor: "Achieving sleek glassy waves or romantic Hollywood curls."
  },
  {
    id: "hair-7",
    name: "Full Couture Hair Coloring",
    category: "color-highlights",
    duration: "120 Mins",
    price: 180,
    description: "Full roots-to-ends painting utilizing ammonia-free luxury Italian color compounds. Ensures dense pigmentation, multi-tonal richness, and a glass-like shine.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(2),
    bestFor: "Rich monochrome tones, complete gray coverage, or deep copper color."
  },
  {
    id: "hair-8",
    name: "Signature French Balayage",
    category: "color-highlights",
    duration: "180 Mins",
    price: 290,
    description: "Bespoke hand-painted dimension that blends effortlessly. Includes our premium bond-multiplying protective glaze, custom gloss toner, and a blowout finish.",
    iconName: "Sparkles",
    imageUrl: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80",
    bestFor: "Low-maintenance, sun-kissed blonde gradients with beautiful growth."
  },
  {
    id: "hair-9",
    name: "Multi-Dimensional Highlights",
    category: "color-highlights",
    duration: "150 Mins",
    price: 220,
    description: "Precision foil highlights mapping the scalp to maximize volume, movement, and brightness. Includes customized glaze and premium metal-detox wash.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(0),
    bestFor: "Adding profound depth and dramatic brightness to any base color."
  },
  {
    id: "hair-10",
    name: "24K Caviar Luxury Hair Spa",
    category: "treatment-spa",
    duration: "90 Mins",
    price: 220,
    description: "Our iconic hair alchemy. Reconstructs dry, stressed fibers with pure white caviar extract and microscopic gold lipids under a gentle micro-steam canopy.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(1),
    bestFor: "Reversing thermal heat damage and infusing deep weightless moisture."
  },
  {
    id: "hair-11",
    name: "Premium Keratin Therapy",
    category: "treatment-spa",
    duration: "150 Mins",
    price: 250,
    description: "Deep infusive protein restructuring that coats the hair cortex, smoothing away frizz, adding immense weight, and cutting blow-dry time in half for months.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(2),
    bestFor: "Frizz-prone, unruly waves wanting luxurious smoothness and manageability."
  },
  {
    id: "hair-12",
    name: "Luxe Hair Smoothening",
    category: "treatment-spa",
    duration: "180 Mins",
    price: 280,
    description: "An intensive thermal flattening system utilizing luxury silk proteins to lock in flat, straight, silky hair with high resistance to humidity.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(3),
    bestFor: "Sleek, mirror-straight aesthetic with zero frizz."
  },
  {
    id: "hair-13",
    name: "Molecular Hair Botox",
    category: "treatment-spa",
    duration: "120 Mins",
    price: 240,
    description: "Anti-aging cellular hair filler rich in raw hyaluronic acids, collagen, and caviar oils. Plumps thin fibers from within to produce immense density.",
    iconName: "Sparkles",
    imageUrl: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    bestFor: "Fine, limp, or chemically fragile hair lacking body and shine."
  },
  {
    id: "hair-14",
    name: "Invisible Luxury Extensions",
    category: "extensions-bridal",
    duration: "240 Mins",
    price: 550,
    description: "Individually customized premium double-drawn Remy human hair extensions. Seamlessly cold-bonded to ensure natural weight, immense length, and density.",
    iconName: "Sparkles",
    imageUrl: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80",
    bestFor: "Adding instant elite length, dramatic volume, and color accents."
  },
  {
    id: "hair-15",
    name: "Haute Bridal Hair Styling",
    category: "extensions-bridal",
    duration: "120 Mins",
    price: 320,
    description: "The peak of portrait readiness. Exquisite, luxury bridal styling of updos, structured braids, or cascading waves. Includes prior trial consult and veil prep.",
    iconName: "Sparkles",
    imageUrl: getLocalImage(2),
    bestFor: "A timeless, ethereal look for the modern discerning bride."
  },
  {
    id: "hair-16",
    name: "Sovereign Beard Grooming",
    category: "grooming",
    duration: "30 Mins",
    price: 45,
    description: "Precision razor profiling, clipper sculpting, and moisturizing beard conditioning with organic essential oils. Finished with a refreshing hot stone therapy.",
    iconName: "Scissors",
    imageUrl: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80",
    bestFor: "Perfect symmetrical contouring, sharp mustache lining, and deep beard shine."
  }
];

export const EXPERTS: Expert[] = [
  {
    id: "exp-1",
    name: "Elena Rostova",
    role: "Artistic Director & Haute Hair Sculptor",
    specialty: "Couture Cuts, Precision Layers & Balayage",
    experience: "15 Years",
    imageUrl: getLocalImage(0),
    rating: 4.9,
    bio: "Elena trained in Paris and Milan, sculpting looks for runway shows and discerning clients. She views haircutting as fluid, organic architecture.",
    socials: { instagram: "@elena_rostova_hair" }
  },
  {
    id: "exp-2",
    name: "Marcus Vance",
    role: "Master Color Alchemist & Balayage Specialist",
    specialty: "High-Dimensional Balayage & Keratin Solutions",
    experience: "12 Years",
    imageUrl: getLocalImage(1),
    rating: 5.0,
    bio: "Marcus is world-renowned for organic, seamless hair painting. He is a premier educator on blondes, multi-dimensional highlights, and keratin formulas.",
    socials: { instagram: "@marcus_vance_color" }
  },
  {
    id: "exp-3",
    name: "Rajesh Sharma",
    role: "Elite Grooming Specialist & Bridal Stylist",
    specialty: "Men's Classic Grooming & Bridal Hair Artistry",
    experience: "10 Years",
    imageUrl: getLocalImage(2),
    rating: 4.8,
    bio: "Rajesh blends precision sharp barbering with elegant bridal updo techniques, offering unmatched attention to detail and texture customization.",
    socials: { instagram: "@rajesh_sharma_grooming" }
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Rudra White Caviar Elixir",
    category: "haircare",
    price: 125,
    rating: 4.9,
    imageUrl: getLocalImage(0),
    description: "A highly active molecular serum infused with Swiss white caviar lipids and truffle extract to instantly restore hair gloss, strength, and absolute silkiness.",
    volume: "50ml",
    isBestSeller: true
  },
  {
    id: "prod-2",
    name: "Satin-Silk Organic Reconstructing Oil",
    category: "wellness",
    price: 85,
    rating: 4.8,
    imageUrl: getLocalImage(1),
    description: "An incredibly light botanical blend of organic argan, cold-pressed marula, and jasmine flower absolute to protect against heat and deliver deep, satin luxury.",
    volume: "120ml",
    isBestSeller: true
  },
  {
    id: "prod-3",
    name: "Pure Keratin Micro-Shield Spray",
    category: "haircare",
    price: 65,
    rating: 4.7,
    imageUrl: getLocalImage(2),
    description: "Thermal defense barrier enriched with hydrolyzed wheat proteins to block atmospheric humidity, eliminate frizz, and shield hair cuticles from high heat.",
    volume: "150ml"
  },
  {
    id: "prod-4",
    name: "Hyaluronic Fiber Botox Volumizer",
    category: "haircare",
    price: 95,
    rating: 5.0,
    imageUrl: getLocalImage(3),
    description: "A highly specialized leave-in restructuring treatment that dramatically increases the diameter of limp strands for a fuller, denser, and incredibly bouncy appearance.",
    volume: "100ml"
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "port-1",
    title: "Dimensional Parisian Balayage",
    category: "Coloring",
    beforeUrl: getLocalImage(2),
    afterUrl: getLocalImage(0),
    description: "Marcus transformed a brassy, over-processed blonde into a rich, healthy, seamlessly melted buttery French balayage using nourishing plant-amino glazes.",
    expertId: "exp-2"
  },
  {
    id: "port-2",
    title: "Sovereign Bridal Hair Artistry",
    category: "Bridal",
    beforeUrl: getLocalImage(0),
    afterUrl: getLocalImage(2),
    description: "An elegant, bespoke bridal updo featuring delicate hand-styled waves and integrated pearl accessory accents, crafted to endure beautifully.",
    expertId: "exp-3"
  },
  {
    id: "port-3",
    title: "Precision Textured Razor Crop",
    category: "Haircuts",
    beforeUrl: getLocalImage(1),
    afterUrl: getLocalImage(3),
    description: "Rajesh performed a full style reconstruction, delivering a highly modern, sharp crop with structured side profiles and deep clay-based definition.",
    expertId: "exp-3"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Genevieve Dubois",
    rating: 5,
    text: "Rudra is not merely a salon; it is a sacred sanctuary of hair taste. Elena's hair sculpt was life-changing, and the 24K caviar hair spa felt like pure divine therapy.",
    treatment: "Couture Haircut & Caviar Spa",
    imageUrl: getLocalImage(0)
  },
  {
    id: "test-2",
    name: "Alexandra Sterling",
    rating: 5,
    text: "The French Balayage from Marcus is divine. The color transition is incredibly organic, and my hair feels incredibly thick and healthy. I get endless compliments in New York!",
    treatment: "French Balayage & Gloss",
    imageUrl: getLocalImage(1)
  },
  {
    id: "test-3",
    name: "Clara Sinclair",
    rating: 5,
    text: "Rajesh Sharma is an absolute wizard. His attention to detail during my bridal styling session was flawless. My hair held beautifully for over 14 hours!",
    treatment: "Haute Bridal Hair Styling",
    imageUrl: getLocalImage(2)
  }
];

export const FAQS = [
  {
    question: "How do I book an appointment and prepare for it?",
    answer: "You can book an appointment easily through our online booking form above, or call/WhatsApp us directly. To prepare, we recommend arriving with clean, dry hair if you are booking styling services, or with pictures of your desired inspiration."
  },
  {
    question: "How long does a professional hair coloring session take?",
    answer: "Standard hair coloring sessions take between 1.5 to 2 hours. High-dimensional works, such as our Signature French Balayage, can take up to 3 to 4 hours as they require intricate hand-painting, customized glazes, and bonding treatments."
  },
  {
    question: "What is the difference between Hair Botox and Keratin treatments?",
    answer: "Keratin treatment focuses on deep smoothing, straightening, and removing frizz by coating the hair fiber with proteins. Hair Botox is an intensive deep-conditioning filler that plumps thin, dry, or damaged hair from within using collagen and caviar oils, adding natural volume and shine without altering your natural curl pattern."
  },
  {
    question: "What is your recommended after-care for Keratin & smoothening treatments?",
    answer: "To extend the longevity of your Keratin or smoothening treatments, we recommend using sulfate-free and sodium-chloride-free shampoos (like our Rudra premium range), avoiding tight hair-ties for the first 48 hours, and minimizing immediate exposure to chlorine or salt water."
  },
  {
    question: "What is your cancellation and reservation policy?",
    answer: "We require at least 24 hours' notice for any cancellation or rescheduling. Since our boutique suites are reserved exclusively for you, this allows us to notify and offer the slot to clients on our waitlist."
  }
];
