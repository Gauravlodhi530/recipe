/**
 * Verified ImageKit URLs already owned/hosted by this project, plus a
 * lightweight inline SVG fallback so no <img> ever renders broken.
 */
export const IMAGES = {
  poha: "https://ik.imagekit.io/gauravkumar007/recipe-image/poha-recipe-2.jpg?updatedAt=1755248214038",
  ravaLaddu: "https://ik.imagekit.io/gauravkumar007/recipe-image/rava-laddu-recipe.webp?updatedAt=1755248217601",
  masalaDosa: "https://ik.imagekit.io/gauravkumar007/recipe-image/6093dc1d77053892307086.jpg?updatedAt=1757929041177",
  oatsChivda: "https://ik.imagekit.io/gauravkumar007/recipe-image/oats-chivda-recipes(1).jpg?updatedAt=1757929111017",
  ravaDosa: "https://ik.imagekit.io/gauravkumar007/recipe-image/Rava-Dosa-Recipe.jpg?updatedAt=1757929185506",
  meduVada: "https://ik.imagekit.io/gauravkumar007/recipe-image/22c3b7e9c6aa727c9168656c4e1ac0e6.jpg?updatedAt=1757929245010",
  choleBhature: "https://ik.imagekit.io/gauravkumar007/recipe-image/OIP.webp?updatedAt=1757928882121",
  ragdaPatties: "https://ik.imagekit.io/gauravkumar007/recipe-image/image.webp?updatedAt=1757928948242",
  allamPachadi: "https://ik.imagekit.io/gauravkumar007/recipe-image/R.jpg?updatedAt=1757928730889",
  mushroomRice: "https://ik.imagekit.io/gauravkumar007/recipe-image/chickenmorels2-scaled-e1680012817282.webp?updatedAt=1757928645812",
  margheritaPizza: "https://ik.imagekit.io/gauravkumar007/recipe-image/photo-1732827095461-db5644590a63.avif?updatedAt=1757928090809",
  mushroomPasta: "https://ik.imagekit.io/gauravkumar007/recipe-image/premium_photo-1694850980331-fd0dd7f6617b.avif?updatedAt=1757928299870",
  avocadoToast: "https://ik.imagekit.io/gauravkumar007/recipe-image/photo-1752095809157-9dd2e2dfae8b.avif?updatedAt=1757928391774",
  aboutBoard: "/about recipe.png",
  // Verified Unsplash / Pexels / Wikimedia images (HTTP 200 checked)
  paneerButterMasala: "https://images.pexels.com/photos/9609838/pexels-photo-9609838.jpeg?auto=compress&cs=tinysrgb&w=900",
  dalMakhani: "https://images.unsplash.com/photo-1789983665266-f1a6ea13b311?auto=format&fit=crop&w=900&q=80",
  rajmaChawal: "https://images.unsplash.com/photo-1623690856012-85292929be28?auto=format&fit=crop&w=900&q=80",
  alooParatha: "https://images.pexels.com/photos/40262799/pexels-photo-40262799.jpeg?auto=compress&cs=tinysrgb&w=900",
  kadaiPaneer: "https://images.pexels.com/photos/29684990/pexels-photo-29684990/free-photo-of-spicy-indian-curry-in-traditional-kadai.jpeg?auto=compress&cs=tinysrgb&w=900",
  palakPaneer: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&w=900&q=80",
  idli: "https://images.unsplash.com/photo-1741376509047-66dae5df90f9?auto=format&fit=crop&w=900&q=80",
  upma: "https://images.unsplash.com/photo-1708793873401-e8c6c153b76a?auto=format&fit=crop&w=900&q=80",
  pavBhaji: "https://images.pexels.com/photos/7625089/pexels-photo-7625089.jpeg?auto=compress&cs=tinysrgb&w=900",
  samosa: "https://images.unsplash.com/photo-1732519970445-8f2d6998961f?auto=format&fit=crop&w=900&q=80",
  dhokla: "https://images.unsplash.com/photo-1714799263291-272975db795a?auto=format&fit=crop&w=900&q=80",
  gulabJamun: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=900&q=80",
  rasgulla: "https://images.unsplash.com/photo-1714799263412-2e0c1f875959?auto=format&fit=crop&w=900&q=80",
  kheer: "https://images.unsplash.com/photo-1590055619273-44b5b6ce52e8?auto=format&fit=crop&w=900&q=80",
  indianCurryAlt: "https://images.unsplash.com/photo-1708793873401-e8c6c153b76a?auto=format&fit=crop&w=900&q=80",
  parathaAlt: "https://images.pexels.com/photos/39833402/pexels-photo-39833402.jpeg?auto=compress&cs=tinysrgb&w=900",
};

export const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%23F1F5EC'/%3E%3Ccircle cx='400' cy='230' r='90' fill='%23E3EEDB' stroke='%232E7D32' stroke-width='4'/%3E%3Ccircle cx='400' cy='230' r='55' fill='%23FFF7ED' stroke='%23E65100' stroke-width='3'/%3E%3Ctext x='400' y='370' text-anchor='middle' font-family='Georgia,serif' font-size='26' fill='%231F2937'%3EFoodie Vegetarian Kitchen%3C/text%3E%3C/svg%3E";
