export const categories = [
  {
    slug: "breakfast",
    name: "Breakfast",
    shortDesc: "Warm poha, crisp dosas, fluffy idlis and quick morning plates.",
    color: "#2E7D32",
  },
  {
    slug: "lunch",
    name: "Lunch",
    shortDesc: "Balanced dal, sabzi, rice bowls and tiffin-friendly vegetarian meals.",
    color: "#388E3C",
  },
  {
    slug: "dinner",
    name: "Dinner",
    shortDesc: "Comforting curries, rich paneer gravies and family dinner classics.",
    color: "#1B5E20",
  },
  {
    slug: "snacks",
    name: "Snacks",
    shortDesc: "Evening chai companions, steamed bites and crispy homemade snacks.",
    color: "#E65100",
  },
  {
    slug: "street-food",
    name: "Street Food",
    shortDesc: "Beloved Indian chaat, pav bhaji and bazaar-style favourites made cleanly at home.",
    color: "#EF6C00",
  },
  {
    slug: "desserts",
    name: "Desserts",
    shortDesc: "Traditional Indian mithai, milk puddings and festive sweet treats.",
    color: "#F57C00",
  },
  {
    slug: "beverages",
    name: "Beverages",
    shortDesc: "Spiced chai, cooling lassi, thandai and refreshing homemade drinks.",
    color: "#558B2F",
  },
  {
    slug: "healthy-recipes",
    name: "Healthy Recipes",
    shortDesc: "Light, fibre-rich, protein-conscious vegetarian dishes for everyday eating.",
    color: "#2E7D32",
  },
  {
    slug: "south-indian",
    name: "South Indian",
    shortDesc: "Dosa, idli, sambar, vada and fragrant rice dishes from the southern kitchen.",
    color: "#33691E",
  },
  {
    slug: "north-indian",
    name: "North Indian",
    shortDesc: "Slow-cooked dals, paneer masalas, parathas and Punjabi household staples.",
    color: "#BF360C",
  },
  {
    slug: "festival-recipes",
    name: "Festival Recipes",
    shortDesc: "Traditional dishes prepared for Diwali, Holi, Ganesh Chaturthi and family celebrations.",
    color: "#D84315",
  },
  {
    slug: "quick-recipes",
    name: "Quick Recipes",
    shortDesc: "Straightforward vegetarian meals that come together in 30 minutes or less.",
    color: "#43A047",
  },
];

export const getCategoryBySlug = (slug) =>
  categories.find((c) => c.slug === slug);

export const getCategorySlug = (name = "") =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
