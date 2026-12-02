import type { Product } from "./types";
const img = (name: string) => `/images/${name}.jpg`;
export const demoProducts: Product[] = [
  { id: "morango", name: "Morango Hype", description: "Refresco congelante de morango, cheio de sabor.", category: "Refrescos", price: 12, image_url: img("01_morango"), active: true, featured: true, sizes: ["P", "M", "G"] },
  { id: "blueberry", name: "Blueberry Hype", description: "Um sabor intenso de frutas azuis com muito gelo.", category: "Refrescos", price: 12, image_url: img("02_blueberry"), active: true, featured: true, sizes: ["P", "M", "G"] },
  { id: "maracuja", name: "Maracujá Hype", description: "Tropical, cítrico e super refrescante.", category: "Refrescos", price: 12, image_url: img("03_maracuja"), active: true, sizes: ["P", "M", "G"] },
  { id: "uva", name: "Uva Hype", description: "Doce na medida e com refrescância intensa.", category: "Refrescos", price: 12, image_url: img("04_uva"), active: true, sizes: ["P", "M", "G"] },
  { id: "limao", name: "Limão Hype", description: "Uma explosão cítrica para refrescar o dia.", category: "Refrescos", price: 12, image_url: img("05_limao"), active: true, sizes: ["P", "M", "G"] },
  { id: "tropical", name: "Tropical Hype", description: "Mistura colorida de sabores tropicais.", category: "Refrescos", price: 14, image_url: img("06_tropical"), active: true, sizes: ["P", "M", "G"] },
  { id: "coco", name: "Coco Hype", description: "Sabor suave com toque tropical.", category: "Refrescos", price: 14, image_url: img("07_coco"), active: true, sizes: ["P", "M", "G"] },
  { id: "abacaxi", name: "Abacaxi Hype", description: "Abacaxi geladinho para qualquer momento.", category: "Refrescos", price: 14, image_url: img("08_abacaxi"), active: true, sizes: ["P", "M", "G"] },
  { id: "melancia", name: "Melancia Hype", description: "Leve, frutado e refrescante.", category: "Refrescos", price: 14, image_url: img("09_melancia"), active: true, sizes: ["P", "M", "G"] },
  { id: "manga", name: "Manga Hype", description: "Sabor marcante de manga madura.", category: "Refrescos", price: 14, image_url: img("10_manga"), active: true, sizes: ["P", "M", "G"] }
];