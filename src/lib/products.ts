import type { LucideIcon } from "lucide-react";
import { Bone, Fish, Pill, Leaf, Bath, Droplets, Cookie, Sparkles, Tag, Utensils } from "lucide-react";

/**
 * Shop products. Names/prices live here (product names read like brand names,
 * so they stay constant); category + section chrome are localized in messages.
 * Each product has a real photograph on a white/transparent background
 * (public/products/*) plus a category icon shown as a small corner badge.
 */
export const PRODUCT_CATEGORIES = [
  "food",
  "supplements",
  "grooming",
  "toys",
  "accessories",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  icon: LucideIcon;
  tone: "blue" | "lime" | "neutral";
  popular?: boolean;
};

export const PRODUCTS: Product[] = [
  { id: "salmon-formula",  name: "Canagan Scottish Salmon",    category: "food",        price: 38, image: "/products/salmon-formula.png", icon: Fish,     tone: "blue",    popular: true },
  { id: "puppy-growth",    name: "Canagan Puppy Chicken",      category: "food",        price: 32, image: "/products/puppy-growth.png",   icon: Bone,     tone: "lime",    popular: true },
  { id: "dental-sticks",   name: "Tribal Dental Sticks",       category: "food",        price: 9,  image: "/products/dental-sticks.jpg",  icon: Cookie,   tone: "neutral", popular: true },
  { id: "joint-oil",       name: "Lysiphar Joint Oil",         category: "supplements", price: 24, image: "/products/joint-oil.jpg",      icon: Pill,     tone: "blue",    popular: true },
  { id: "coconut-oil",     name: "AniForte Coconut Oil",       category: "supplements", price: 19, image: "/products/coconut-oil.jpg",    icon: Leaf,     tone: "lime" },
  { id: "joint-granules",  name: "Phyt' Joints & Bones",       category: "supplements", price: 22, image: "/products/joint-granules.jpg", icon: Pill,     tone: "neutral" },
  { id: "gentle-shampoo",  name: "DOG Gentle Wash",            category: "grooming",    price: 16, image: "/products/shampoo.jpg",        icon: Bath,     tone: "blue",    popular: true },
  { id: "coat-mist",       name: "DOG Calm Cologne",           category: "grooming",    price: 14, image: "/products/coat-cologne.jpg",   icon: Droplets, tone: "lime" },
  { id: "plush-orca",      name: "Stay Wild Orca Toy",         category: "toys",        price: 11, image: "/products/orca-toy.jpg",       icon: Sparkles, tone: "lime",    popular: true },
  { id: "rope-tug",        name: "Rainbow Rope Tug",           category: "toys",        price: 8,  image: "/products/rope-toy.jpg",       icon: Sparkles, tone: "neutral" },
  { id: "leather-collar",  name: "Hawkhurst Leather Collar",   category: "accessories", price: 24, image: "/products/leather-collar.jpg", icon: Tag,      tone: "blue" },
  { id: "melamine-bowl",   name: "Soluna Melamine Bowl",       category: "accessories", price: 18, image: "/products/melamine-bowl.jpg",  icon: Utensils, tone: "lime" },
];

export const POPULAR_PRODUCTS = PRODUCTS.filter((p) => p.popular);

/** Small corner-badge tints (the photo itself sits on a white panel). */
export const TONES: Record<Product["tone"], string> = {
  blue: "bg-brand-blue/10 text-brand-blue",
  lime: "bg-brand-lime/50 text-ink",
  neutral: "bg-ink/5 text-ink",
};
