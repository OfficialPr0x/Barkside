export const site = {
  name: "Barkside Pets",
  tagline: "Fernie's natural & holistic pet supply store",
  legalName: "Barkside Pets",
  established: 2009,
  description:
    "An independent, community-driven pet supply store in the Rocky Mountain town of Fernie, BC — focused on natural and holistic nutrition and adventure gear for active pets.",
  phoneDisplay: "(250) 423-4332",
  phoneHref: "tel:+12504234332",
  email: "info@barkside.com",
  address: {
    street: "791A 2nd Avenue",
    city: "Fernie",
    region: "BC",
    postal: "V0B 1M0",
    country: "Canada",
  },
  facebook: {
    handle: "BARKSiDEFernie",
    url: "https://www.facebook.com/BARKSiDEFernie",
  },
  mapsQuery: "Barkside+Pets,+791A+2nd+Ave,+Fernie,+BC+V0B+1M0",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12792.517610788695!2d-115.059462!3d49.505478000000004!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53656b8a02fff2f3%3A0xe888ccfb6f408ef6!2sBarkside%20Pets!5e1!3m2!1sen!2sus!4v1781461083631!5m2!1sen!2sus",
  socialImageUrl:
    "https://res.cloudinary.com/dkc1pmbma/image/upload/q_auto/f_auto/v1781461880/ChatGPT_Image_Jun_14_2026_12_30_48_PM_gukhal.png",
} as const;

export const hours = [
  { day: "Monday", time: "10 am – 6 pm" },
  { day: "Tuesday", time: "10 am – 6 pm" },
  { day: "Wednesday", time: "10 am – 6 pm" },
  { day: "Thursday", time: "10 am – 6 pm" },
  { day: "Friday", time: "10 am – 6 pm" },
  { day: "Saturday", time: "10 am – 6 pm" },
  { day: "Sunday", time: "12 pm – 5 pm" },
] as const;

export const hoursSummary = [
  { label: "Mon – Sat", time: "10 am – 6 pm" },
  { label: "Sunday", time: "12 pm – 5 pm" },
] as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Eat",
    href: "/eat",
    children: [
      { label: "Dog Food", href: "/eat/dog-food", description: "Raw, freeze-dried, dehydrated & kibble" },
      { label: "Dog Treats", href: "/eat/dog-treats", description: "Whole-food, high-protein rewards" },
      { label: "Cat Food", href: "/eat/cat-food", description: "Raw, freeze-dried & canned" },
      { label: "Cat Treats", href: "/eat/cat-treats", description: "Grain-free, limited-ingredient" },
      { label: "Small Animals", href: "/eat/small-animals", description: "Rabbits, guinea pigs, birds & more" },
    ],
  },
  { label: "Adventure Gear", href: "/adventure-gear" },
  { label: "Find Us", href: "/find-us" },
  { label: "Contact", href: "/contact" },
];
