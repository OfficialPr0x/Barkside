export type Featured = {
  name: string;
  blurb: string;
};

export type Category = {
  slug: string;
  title: string;
  pet: "Dog" | "Cat" | "Small Animal";
  kind: "Food" | "Treats" | "Supplies";
  short: string;
  intro: string;
  philosophy: string;
  brands: string[];
  featured: Featured[];
  accent: "forest" | "sky" | "amber";
};

export const categories: Category[] = [
  {
    slug: "dog-food",
    title: "Dog Food",
    pet: "Dog",
    kind: "Food",
    accent: "forest",
    short: "Raw, freeze-dried, dehydrated & kibble options chosen for whole-food nutrition.",
    intro:
      "Our dog food department carries a wide selection of raw, freeze-dried, dehydrated and premium kibble. Every brand on the shelf has earned its place — and each has its own story we're happy to walk you through.",
    philosophy:
      "We believe in whole-food ingredients and tailored nutrition. Not sure where to start? Ask us about transitioning to raw, rotating proteins, or matching a formula to your dog's life stage and activity level.",
    brands: [
      "Vital Essentials",
      "Healthy Paws",
      "Back2Raw",
      "Open Farm",
      "Weruva",
      "Nature's Logic",
      "Ziwi Peak",
      "Green Juju",
      "Grandma Lucy's",
      "Woof",
      "Primal Pet Foods",
      "Rawz",
      "Perfectly Raw",
      "First Mate",
      "Petcurean Go!",
      "Petcurean Now Fresh",
      "Taste of the Wild",
      "The Honest Kitchen",
      "Rawbone Pet Co.",
      "Sunday Pets",
      "Pets Go Raw",
    ],
    featured: [
      {
        name: "Vital Essentials",
        blurb:
          "Freeze-dried raw patties deliver limited-ingredient, butcher-cut protein with naturally occurring vitamins and minerals — supporting strong muscles, healthy digestion and oral health. Frozen raw patties are also available.",
      },
      {
        name: "Healthy Paws",
        blurb:
          "The Canine Complete formula features a species-specific 5-strain probiotic blend (from domestic dogs and free-range wolves), Atlantic sea kelp and ingredients with prebiotic, antioxidant and anti-inflammatory properties. The Big Box Dinner offers larger chunks of hormone- and antibiotic-free Canadian beef with fruit, veg, kelp and omega-3 fish oils.",
      },
      {
        name: "Back2Raw",
        blurb:
          "For customers transitioning to raw, we recommend the Complete 12-lb Combos. Match the protein source to your dog's current food, feed the last kibble meal for dinner, then introduce fully thawed raw at breakfast.",
      },
    ],
  },
  {
    slug: "dog-treats",
    title: "Dog Treats",
    pet: "Dog",
    kind: "Treats",
    accent: "amber",
    short: "Whole-food, high-protein snacks with no artificial additives.",
    intro:
      "Our treat wall mirrors our food philosophy: whole-food, high-protein rewards without artificial flavours, colours or fillers. From single-ingredient training treats to indulgent chews, there's something for every good dog.",
    philosophy:
      "Treats should work as hard as the rest of the bowl. We lean toward single-ingredient and functional snacks so you can reward often without compromising the diet.",
    brands: [
      "Green Juju",
      "Rawbone Pet Co.",
      "The Tilted Barn Co.",
      "Vital Essentials",
      "Granville Island Treatery",
      "Northern Biscuit",
      "Puppy Love",
      "Benny Bully's",
      "Yappetizers",
      "The Honest Kitchen",
    ],
    featured: [
      {
        name: "Vital Essentials — VE Raw Bar",
        blurb:
          "Freeze-dried treats made from real beef with no artificial flavourings — high-protein rewards for dogs and cats alike. At the VE Raw Bar, choose from freeze-dried chicken necks, duck necks, pig ears, salmon skins and other single-ingredient snacks rich in protein and essential minerals.",
      },
    ],
  },
  {
    slug: "cat-food",
    title: "Cat Food",
    pet: "Cat",
    kind: "Food",
    accent: "sky",
    short: "Raw, freeze-dried and canned options for obligate carnivores.",
    intro:
      "Cats are obligate carnivores, and our shelves reflect that. We stock raw, freeze-dried and canned options built around real meat, with the butcher-cut proteins, vitamins and minerals cats are designed to thrive on.",
    philosophy:
      "We're happy to help you build a rotation, add moisture to the diet, or find a limited-ingredient formula for sensitive tummies.",
    brands: [
      "Faim Museau",
      "Rawz",
      "Open Farm",
      "Sunday Pets",
      "Vital Essentials",
      "The Honest Kitchen",
      "Fare Game",
      "Identity",
      "Almo",
      "Natural Instincts",
      "Petcurean Go!",
      "Petcurean Now Fresh",
      "Meow (Natural Cat Food)",
      "Taste of the Wild",
    ],
    featured: [
      {
        name: "Vital Essentials",
        blurb:
          "Freeze-dried mini nibs, mini patties and frozen mini patties made from butcher-cut proteins — providing vitamins, minerals and digestive benefits with no artificial ingredients.",
      },
    ],
  },
  {
    slug: "cat-treats",
    title: "Cat Treats",
    pet: "Cat",
    kind: "Treats",
    accent: "amber",
    short: "Grain-free, limited-ingredient snacks made from real meat.",
    intro:
      "Tempting and clean — our cat treats are grain-free and limited-ingredient, made from meats your cat actually wants. Perfect for bonding, training, or simply spoiling.",
    philosophy:
      "Single-protein snacks make it easy to treat sensitive cats without upsetting a carefully balanced diet.",
    brands: [
      "Vital Essentials",
      "Open Farm",
      "Rawz",
      "The Honest Kitchen",
      "Sunday Pets",
    ],
    featured: [
      {
        name: "Vital Essentials",
        blurb:
          "Grain-free, limited-ingredient snacks made from meats like chicken breast, ahi tuna and minnows — pure protein your cat will come running for.",
      },
    ],
  },
  {
    slug: "small-animals",
    title: "Small Animals",
    pet: "Small Animal",
    kind: "Supplies",
    accent: "forest",
    short: "Food and bedding for rabbits, guinea pigs, chinchillas, birds & fish.",
    intro:
      "Small pets deserve great nutrition too. We carry a thoughtful selection of small-animal foods and bedding, and we love sourcing specialty items by request.",
    philosophy:
      "Have a specific dietary requirement or a hard-to-find item? Start a conversation — we order supplies as needed and are happy to consult on the right diet for your little companion.",
    brands: [
      "Rabbit food",
      "Guinea-pig food",
      "Chinchilla food & bedding",
      "Fish food",
      "Bird supplies",
    ],
    featured: [
      {
        name: "Special orders welcome",
        blurb:
          "Can't find a brand or product? We work with customers to order supplies as needed and encourage consultations for specific dietary requirements. Just ask.",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export type GearPartner = {
  name: string;
  description: string;
  url: string;
  domain: string;
};

export const gearPartners: GearPartner[] = [
  {
    name: "Ruff Land Performance Kennels",
    description:
      "Rugged, road-trip-ready kennels engineered to transport dogs safely on every mountain mission.",
    url: "https://rufflandkennels.com",
    domain: "rufflandkennels.com",
  },
  {
    name: "Ruffwear Performance Dog Gear",
    description:
      "Harnesses, packs, boots and outdoor apparel built for dogs that hike, climb and swim as hard as you do.",
    url: "https://ruffwear.com",
    domain: "ruffwear.com",
  },
  {
    name: "Back On Track Canada",
    description:
      "Therapeutic, welltex-infused clothing and gear for humans, horses and dogs — recovery and warmth for active bodies.",
    url: "https://botcanada.com",
    domain: "botcanada.com",
  },
  {
    name: "Bowsers Pet Products",
    description:
      "Luxury, beautifully made pet beds and accessories for the well-earned rest after the trail.",
    url: "https://bowsers.com",
    domain: "bowsers.com",
  },
  {
    name: "Chilly Dogs",
    description:
      "Canadian-made coats and apparel that keep dogs warm and dry through real Rocky Mountain winters.",
    url: "https://chillydogs.ca",
    domain: "chillydogs.ca",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  pets: string;
  loves: string;
  initials: string;
};

export const team: TeamMember[] = [
  {
    name: "Maren Esch",
    role: "Founder & Owner",
    initials: "ME",
    bio: "A former veterinary technician, Maren is deeply knowledgeable about animal health and is currently pursuing her Karen Pryor dog-trainer certification.",
    pets: "Three cattle dogs — Trout, Tyrone & Rebel — and two cats.",
    loves: "Mountain biking, skiing and group dog walks.",
  },
  {
    name: "Tristin Zimmer",
    role: "Nutrition Specialist",
    initials: "TZ",
    bio: "Tristin has been with Barkside since the 2nd Avenue location opened in 2009. After her dogs Freida and Henry struggled with food allergies, she developed deep expertise in canine nutrition.",
    pets: "Dogs Freida & Henry, and cats Cornelius & Moko.",
    loves: "Mountain biking, trail running, snowboarding and camping with her pets.",
  },
];
