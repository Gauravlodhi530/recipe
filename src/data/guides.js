import { IMAGES } from "../utils/recipeImages";
import { siteConfig } from "./siteConfig";

export const cookingGuides = [
  {
    slug: "how-to-make-soft-chapati",
    title: "How to Make Soft Chapati (Phulka) That Stays Soft for Hours",
    category: "Indian Basics",
    readTime: "6 min read",
    publishedDate: "2026-12-20",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.aboutBoard,
    imageAlt: "Fresh cooking ingredients prepared on a wooden board for everyday Indian flatbreads",
    summary:
      "Learn the water ratio, kneading time, resting habit and tawa heat control that keep whole wheat chapatis soft and puffed.",
    sections: [
      {
        heading: "1. Choose Fresh Whole Wheat Flour & Warm Water",
        body: "Use finely milled whole wheat atta and lukewarm water. Warm water relaxes the gluten faster than cold water, making the dough easier to knead and noticeably softer after resting.",
      },
      {
        heading: "2. Knead Smoothly and Always Rest the Dough",
        body: "Knead for 5–6 minutes until the dough feels smooth and dimples softly when pressed. Cover with a damp cloth or lid and rest for at least 20 minutes. Skipping this step is the most common reason chapatis turn chewy.",
      },
      {
        heading: "3. Roll Evenly Without Too Much Dry Flour",
        body: "Dust lightly with dry atta only enough to prevent sticking. Excess dry flour burns on the tawa and dries out the finished roti.",
      },
      {
        heading: "4. Master the Three-Stage Tawa Cook",
        body: "Place the rolled chapati on a hot tawa. Flip as soon as tiny bubbles appear (about 20 seconds). Cook the second side until light brown spots form, then lift onto open flame or press gently with a clean folded cloth to puff cleanly.",
      },
    ],
    keyTakeaways: [
      "Rest kneaded dough 20 minutes covered before rolling.",
      "Keep dry flour dusting minimal so the chapati stays moist.",
      "Stack warm chapatis inside a cotton-lined casserole immediately.",
    ],
    relatedRecipeSlugs: ["aloo-paratha", "paneer-butter-masala", "dal-makhani"],
  },
  {
    slug: "how-to-cook-perfect-basmati-rice",
    title: "How to Cook Perfect Fluffy Basmati Rice Every Time",
    category: "Kitchen Technique",
    readTime: "5 min read",
    publishedDate: "2026-12-20",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.mushroomRice,
    imageAlt: "Fluffy long-grain aromatic basmati rice cooked with herbs",
    summary:
      "Simple rinsing, soaking and resting rules for separate, non-sticky long-grain basmati rice for dal, rajma and biryani.",
    sections: [
      {
        heading: "1. Rinse Until Water Runs Nearly Clear",
        body: "Excess surface starch makes rice grains glue together. Swirl gently in cool water 3–4 times without breaking the delicate long grains.",
      },
      {
        heading: "2. Soak for 20–30 Minutes",
        body: "Soaking lets moisture enter the core of the grain evenly, which reduces cooking time and helps aged basmati elongate cleanly instead of snapping.",
      },
      {
        heading: "3. Absorption Method Ratio",
        body: "For everyday steamed rice, use 1 cup soaked drained basmati rice to 1.75 cups water with a pinch of salt. Bring to a boil, lower heat to minimum, cover tightly and cook 10–12 minutes.",
      },
      {
        heading: "4. Rest Before Fluffing",
        body: "Turn off the flame and keep the lid closed for 5–10 minutes. Fluff gently with a fork rather than a flat spoon so grains stay whole.",
      },
    ],
    keyTakeaways: [
      "Use aged basmati rice for distinct, fragrant grains.",
      "Never lift the lid repeatedly during gentle steaming.",
      "Rest covered 5–10 minutes after turning off heat.",
    ],
    relatedRecipeSlugs: ["rajma-chawal", "veg-biryani", "dal-makhani"],
  },
  {
    slug: "common-indian-cooking-mistakes",
    title: "7 Common Indian Cooking Mistakes (and Simple Fixes)",
    category: "Cooking Tips",
    readTime: "7 min read",
    publishedDate: "2026-12-21",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.choleBhature,
    imageAlt: "Well-cooked North Indian chickpea curry served hot",
    summary:
      "From scorching spice powders to rushing onion browning, fixing a few small habits immediately improves everyday home cooking.",
    sections: [
      {
        heading: "1. Adding Ground Spices to High-Heat Oil",
        body: "Turmeric, coriander and chilli powders burn within seconds over high flame, leaving a bitter aftertaste. Lower the heat completely—or splash a spoonful of water or tomato—right after stirring ground spices.",
      },
      {
        heading: "2. Rushing the Onions",
        body: "Onions build sweetness and body in Indian gravies. Cooking them patiently until translucent or golden brown prevents a sharp raw flavour in the finished curry.",
      },
      {
        heading: "3. Adding Tomatoes Before Lentils Soften",
        body: "Acidic tomatoes tighten chickpea and rajma skins. Always boil legumes completely soft before mixing them into tomato-based masalas.",
      },
      {
        heading: "4. Over-Boiling Paneer",
        body: "Paneer stays soft when folded into finished gravies for the last 2–3 minutes. Prolonged boiling squeezes out moisture and turns cubes rubbery.",
      },
    ],
    keyTakeaways: [
      "Control heat when adding powdered spices.",
      "Match soaking and boiling times for dried legumes.",
      "Season and taste in layers rather than all at once.",
    ],
    relatedRecipeSlugs: ["paneer-butter-masala", "chole-bhature", "rajma-chawal"],
  },
  {
    slug: "essential-indian-spices-guide",
    title: "Essential Indian Spices and Their Everyday Uses",
    category: "Pantry Guide",
    readTime: "8 min read",
    publishedDate: "2026-12-21",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.allamPachadi,
    imageAlt: "Aromatic Indian spice chutney prepared with ginger and tamarind",
    summary:
      "A beginner-friendly guide to the core spices inside a classic Indian masala dabba and how to use each one properly.",
    sections: [
      {
        heading: "Whole Tempering Spices",
        body: "Cumin seeds (jeera) add warm earthiness to dals and rice, mustard seeds (rai) bring nutty pop to poha and South Indian dishes, and carom seeds (ajwain) aid digestion in parathas and pakoras.",
      },
      {
        heading: "Core Ground Powders",
        body: "Turmeric brings gentle colour and earthiness, coriander powder builds gravy body, Kashmiri chilli gives vibrant mild warmth, and amchur adds clean dry tang when lemon or tomato is not desired.",
      },
      {
        heading: "Finishing Aromatics",
        body: "Garam masala and kasuri methi lose volatile aroma when boiled too long. Add them in the final 1–2 minutes of cooking so their fragrance greets you at the table.",
      },
    ],
    keyTakeaways: [
      "Store whole and ground spices away from steam and direct sunlight.",
      "Buy smaller quantities of ground spices so they stay aromatic.",
      "Add garam masala and kasuri methi at the end of cooking.",
    ],
    relatedRecipeSlugs: ["kadai-paneer", "poha", "upma"],
  },
  {
    slug: "how-to-make-paneer-at-home",
    title: "How to Make Soft, Crumb-Free Paneer at Home",
    category: "Indian Basics",
    readTime: "6 min read",
    publishedDate: "2026-12-22",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.ravaLaddu,
    imageAlt: "Traditional homemade Indian dairy preparation",
    summary:
      "Turn full-cream milk and lemon juice into fresh, tender paneer blocks suitable for curries, parathas and bhurji.",
    sections: [
      {
        heading: "1. Heat Milk Gently and Rest Before Curdling",
        body: "Bring 1 litre full-cream milk to a gentle boil, stirring occasionally so the base does not scorch. Turn off the flame and rest 2 minutes so milk is hot but not violently boiling.",
      },
      {
        heading: "2. Add Diluted Acid Gradually",
        body: "Mix 2 tbsp lemon juice or white vinegar with 2 tbsp water. Stir in one spoonful at a time until soft white curds cleanly separate from pale greenish whey.",
      },
      {
        heading: "3. Rinse and Press Gently",
        body: "Drain through a clean muslin cloth, rinse quickly under cool water to remove sourness and press under a light weight for 25–30 minutes for sliceable soft blocks.",
      },
    ],
    keyTakeaways: [
      "Full-cream milk gives the softest, richest yield.",
      "Avoid over-pressing or paneer will turn dry and crumbly.",
      "Use leftover whey to knead extra-soft chapati dough.",
    ],
    relatedRecipeSlugs: ["paneer-butter-masala", "palak-paneer", "kadai-paneer"],
  },
  {
    slug: "easy-vegetarian-lunch-box-ideas",
    title: "Easy Vegetarian Lunch Box Ideas That Stay Tasty Till Noon",
    category: "Meal Planning",
    readTime: "6 min read",
    publishedDate: "2026-12-22",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.poha,
    imageAlt: "Wholesome yellow Kanda Poha breakfast and tiffin dish",
    summary:
      "Practical Indian tiffin combinations that pack cleanly, avoid leaking and stay delicious at room temperature.",
    sections: [
      {
        heading: "Choose Non-Soggy Combinations",
        body: "Dry or semi-dry dishes such as Aloo Paratha with pickle, Kanda Poha, Lemon Rice, and Kadai Paneer rolled in soft rotis travel much better than thin curries.",
      },
      {
        heading: "Cool Steam Before Closing the Box",
        body: "Always let hot rice, parathas or dhokla cool briefly on a plate for 3–5 minutes before sealing the tiffin lid so trapped condensation does not make them soggy.",
      },
      {
        heading: "Balance Carbs, Protein and Crunch",
        body: "Pair one hearty main with a small side of roasted peanuts, cucumber sticks, curd or steamed dhokla so midday meals keep energy steady.",
      },
    ],
    keyTakeaways: [
      "Keep chutneys and wet raitas in a separate leak-proof container.",
      "Prep chopped vegetables or boiled potatoes the night before.",
    ],
    relatedRecipeSlugs: ["aloo-paratha", "dhokla", "poha"],
  },
  {
    slug: "budget-friendly-indian-meals",
    title: "Budget-Friendly Vegetarian Indian Meals for Busy Weeks",
    category: "Meal Planning",
    readTime: "5 min read",
    publishedDate: "2026-12-23",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.ragdaPatties,
    imageAlt: "Affordable homemade pea ragda and potato patties",
    summary:
      "Rely on affordable pantry staples—dals, chickpeas, seasonal greens and potatoes—to cook filling meals all week.",
    sections: [
      {
        heading: "Stock High-Value Dry Staples",
        body: "Dried chickpeas, rajma, white vatana peas, toor dal, moong dal, poha and semolina cost very little per serving while delivering fibre and plant protein.",
      },
      {
        heading: "Buy Seasonal Produce",
        body: "Winter spinach and red carrots, monsoon gourds and everyday onions-tomatoes offer peak flavour at the lowest price.",
      },
      {
        heading: "Cook One Base, Serve Two Ways",
        body: "Boil extra chickpeas on Sunday for Monday's chole bowl and Tuesday's light chaat or tiffin wrap.",
      },
    ],
    keyTakeaways: [
      "Dried legumes cost far less than packaged snacks per serving.",
      "Seasonal vegetables taste fresher and keep grocery bills predictable.",
    ],
    relatedRecipeSlugs: ["rajma-chawal", "poha", "upma"],
  },
  {
    slug: "how-to-prepare-dosa-batter",
    title: "How to Prepare & Ferment Dosa Batter at Home",
    category: "South Indian Basics",
    readTime: "7 min read",
    publishedDate: "2026-12-23",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.masalaDosa,
    imageAlt: "Golden crisp Masala Dosa prepared from naturally fermented batter",
    summary:
      "A clear ratio of rice, urad dal, poha and fenugreek seeds for reliable fermentation in warm or cool Indian kitchens.",
    sections: [
      {
        heading: "Classic 3:1 Ratio",
        body: "Soak 3 cups idli rice (or parboiled rice) with 1/2 tsp fenugreek seeds and 1 cup whole urad dal separately for 4–6 hours. Adding 1/4 cup soaked poha helps make crisp golden dosas.",
      },
      {
        heading: "Grind Smoothly & Watch Batter Temperature",
        body: "Grind urad dal until light and fluffy using chilled water. Grind rice smoothly with slight fine grain. Mix both gently by hand with salt (in warm weather add salt after fermentation).",
      },
      {
        heading: "Fermentation Timing",
        body: "Cover loosely and ferment 8–12 hours in a warm spot until doubled and bubbly. Refrigerate immediately once risen so it does not turn overly sour.",
      },
    ],
    keyTakeaways: [
      "In winter, place the bowl inside a switched-off oven with the light on.",
      "Do not fill the bowl more than halfway—fermented batter rises sharply.",
    ],
    relatedRecipeSlugs: ["masala-dosa", "idli", "rava-dosa"],
  },
  {
    slug: "beginners-guide-to-indian-cooking",
    title: "Beginner's Guide to Cooking Vegetarian Indian Food at Home",
    category: "Indian Basics",
    readTime: "8 min read",
    publishedDate: "2026-12-24",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.pavBhaji || IMAGES.ravaDosa,
    imageAlt: "Freshly prepared homemade South Indian dosa plate",
    summary:
      "Start confidently with 5 core pantry tools, simple tempering steps and dependable first recipes.",
    sections: [
      {
        heading: "Keep Prep Organised (Mise en Place)",
        body: "Indian cooking moves quickly once the oil warms up. Chop onions, tomatoes, ginger and measure spices before turning on the burner.",
      },
      {
        heading: "Start With Simple One-Pan Dishes",
        body: "Kanda Poha, Rava Upma, Yellow Dal Tadka and home-style Rajma teach nearly every foundational technique—tempering, sautéing aromatics and adjusting seasoning.",
      },
      {
        heading: "Taste and Balance Before Serving",
        body: "If a dish tastes flat, it usually needs a pinch of salt or a squeeze of fresh lemon juice rather than more chilli powder.",
      },
    ],
    keyTakeaways: [
      "Chop and measure everything before heating oil.",
      "Use medium heat rather than high flame for even cooking.",
    ],
    relatedRecipeSlugs: ["poha", "upma", "rajma-chawal"],
  },
  {
    slug: "how-to-balance-spices-in-curries",
    title: "How to Balance Spices, Heat and Tang in Indian Curries",
    category: "Cooking Tips",
    readTime: "6 min read",
    publishedDate: "2026-12-24",
    updatedDate: "2026-12-26",
    author: siteConfig.owner.authorName,
    editorialStatus: "published",
    image: IMAGES.meduVada,
    imageAlt: "Crisp golden Medu Vada illustrating balanced traditional seasoning",
    summary:
      "Simple troubleshooting fixes when a curry turns too spicy, too sour, too salty or lacks aroma.",
    sections: [
      {
        heading: "Too Spicy?",
        body: "Stir in 2 tbsp fresh cream, plain whisked curd or a spoonful of cashew paste to gently soften chilli heat without losing richness.",
      },
      {
        heading: "Too Sour?",
        body: "Balance sharp tomatoes or tamarind with a tiny pinch of sugar or jaggery, plus a splash of water or milk and an extra minute of simmering.",
      },
      {
        heading: "Tastes Flat or Heavy?",
        body: "Finish with a bright squeeze of lemon juice or a pinch of crushed kasuri methi right after switching off the flame.",
      },
    ],
    keyTakeaways: [
      "Great curries balance salt, acid, warmth, richness and aroma.",
      "Fix seasoning gradually—add small pinches and taste again.",
    ],
    relatedRecipeSlugs: ["paneer-butter-masala", "dal-makhani", "kadai-paneer"],
  },
];

export function getGuideBySlug(slug) {
  return cookingGuides.find((g) => g.slug === slug) || null;
}
