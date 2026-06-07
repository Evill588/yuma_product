import casquette_1 from "../public/image/casquette_1.jpg";
import casquette_2 from "../public/image/casquette_2.jpg";
import chaussure_1 from "../public/image/chaussure_1.jpg";
import chemise_1 from "../public/image/chemise_1.jpg";
import jean_1 from "../public/image/jean_1.jpg";
import sac_1 from "../public/image/sac_1.jpg";
import sac_2 from "../public/image/sac_2.jpg";
import sandale_1 from "../public/image/sandale_1.jpg";
import tshirt_1 from "../public/image/tshirt_1.jpg";
import veste_1 from "../public/image/veste_1.jpg";

const categories = [
  { label: "T-shirt", image: "/image/tshirt_2.jpg" },
  { label: "Veste", image: "/image/veste_2.jpg" },
  { label: "Chemise", image: "/image/chemise_2.jpg" },
  { label: "Jean", image: "/image/jean_2.jpg" },
  { label: "Sac", image: "/image/sac_3.jpg" },
  { label: "Chaussures", image: "/image/chaussure_2.jpg" },
  { label: "Montres", image: "/image/montre_1.jpg" },
  { label: "Casquette", image: "/image/casquette_3.jpg" },
  { label: "Toutes catégories", image: "/image/casquette_3.jpg" },
];

const flashSaleProducts = [
  {
    title: "Vestes Performance EliteShield pour hommes",
    price: "Rp255.000",
    oldPrice: "Rp625.000",
    progress: 90,
    image: veste_1,
  },
  {
    title: "Chapeau gris d'été pour hommes",
    price: "Rp99.000",
    oldPrice: "Rp160.000",
    progress: 90,
    image: casquette_1,
  },
  {
    title: "Sac bandoulière pour appareil photo OptiZoom",
    price: "Rp250.000",
    oldPrice: "Rp425.000",
    progress: 50,
    image: sac_1,
  },
  {
    title: "Sandales à talons gris Cloudy Chic",
    price: "Rp270.000",
    oldPrice: "Rp580.000",
    progress: 50,
    image: sandale_1,
  },
];

const todaysProducts = [
  {
    title: "Collection de jeans UrbanEdge pour hommes",
    subtitle: "4,9 · 10K+ vendus",
    price: "Rp253.000",
    oldPrice: "Rp370.000",
    image: jean_1,
  },
  {
    title: "Chemise Oxford manches longues Essentials pour hommes",
    subtitle: "4,9 · 10K+ vendus",
    price: "Rp179.000",
    image: chemise_1,
  },
  {
    title: "Brogues élégantes StyleHaven pour hommes",
    subtitle: "4,9 · 8K+ vendus",
    price: "Rp199.000",
    oldPrice: "Rp325.000",
    image: casquette_2,
  },
  {
    title: "T-shirt à col rond manches longues Essential pour hommes",
    subtitle: "4,9 · 5K+ vendus",
    price: "Rp120.000",
    image: tshirt_1,
  },
  {
    title: "Chaussures formelles ClassicGent pour hommes",
    subtitle: "4,9 · 4K+ vendus",
    price: "Rp199.000",
    image: chaussure_1,
  },
  {
    title: "Collection de sacs fourre-tout élégants ChicCarry pour femmes",
    subtitle: "4,9 · 500+ vendus",
    price: "Rp650.000",
    image: sac_2,
  },
];

const stores = [
  {
    name: "Nike Sae Mall",
    tagline: "Fais-le !",
    products: ["Rp650.000", "Rp270.000", "Rp99.000"],
    image: "/image/nike.jpg",
  },
  {
    name: "Barudak Disaster Mall",
    tagline: "Libère ta mode",
    products: ["Rp324.000", "Rp199.000", "Rp120.000"],
    image: "/image/barudak.jpg",
  },
  {
    name: "Galaxy Galleria Mall",
    tagline: "Soyez extraordinaire",
    products: ["Rp179.000", "Rp199.000", "Rp253.000"],
    image: "/image/galaxy.jpg",
  },
  {
    name: "Aurora Well Mall",
    tagline: "Chic, audacieux, confiant",
    products: ["Rp250.000", "Rp162.000", "Rp255.000"],
    image: "/image/aurora.jpg",
  },
];

export { categories, flashSaleProducts, todaysProducts, stores };
