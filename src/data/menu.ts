// ─── This weekend's menu. Edit freely. ───
// options: the sizes/bundles people can order (prices are placeholders, so set your own).
//          Leave options empty [] for "Inquire" items.
// flavors: optional, shown as "This weekend: ..." on the menu card.
// status:  "available" | "limited" (shows "Only a few left") | "soldout"
// allergens: any of "gluten", "dairy", "eggs", "nuts", "peanuts", "soy"

export type Allergen = "gluten" | "dairy" | "eggs" | "nuts" | "peanuts" | "soy";
export type Status = "available" | "limited" | "soldout";

export interface Option {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  emoji: string;
  name: string;
  desc: string;
  options: Option[];
  flavors?: string[];
  status: Status;
  allergens: Allergen[];
}

export const allergenLabels: Record<Allergen, string> = {
  gluten: "Gluten",
  dairy: "Dairy",
  eggs: "Eggs",
  nuts: "Tree nuts",
  peanuts: "Peanuts",
  soy: "Soy",
};

export const menuItems: MenuItem[] = [
  {
    id: "cookies",
    emoji: "🍪",
    name: "Chocolate Chip Cookies",
    desc: "Chewy center, crisp edges, lots of chocolate.",
    options: [
      { id: "single", label: "Single", price: 3 },
      { id: "half-dozen", label: "Half dozen", price: 15 },
      { id: "dozen", label: "Dozen", price: 28 },
    ],
    status: "available",
    allergens: ["gluten", "dairy", "eggs", "soy"],
  },
  {
    id: "muffins",
    emoji: "🧁",
    name: "Muffins",
    desc: "Fresh-baked, with flavors that rotate each weekend.",
    options: [
      { id: "single", label: "Single", price: 3.5 },
      { id: "four-pack", label: "4-pack", price: 12 },
      { id: "dozen", label: "Dozen", price: 32 },
    ],
    flavors: ["Blueberry", "Lemon Poppyseed"],
    status: "available",
    allergens: ["gluten", "dairy", "eggs"],
  },
  {
    id: "banana-bread",
    emoji: "🍌",
    name: "Banana Bread",
    desc: "Moist, made with extra-ripe bananas.",
    options: [
      { id: "loaf", label: "Loaf", price: 10 },
      { id: "two-loaves", label: "2 loaves", price: 18 },
    ],
    status: "available",
    allergens: ["gluten", "dairy", "eggs"],
  },
];

export const money = (n: number) => `$${n.toFixed(2)}`;
