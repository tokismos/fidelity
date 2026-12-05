import { DrawingGroupName, DrawingName, ShopTone } from "@/types"

type DrawingGroup = {
  name: DrawingGroupName
  title: string
  // The label is read by screen readers
  drawings: { name: DrawingName; label: string }[]
}

// Every picture an owner can pick, by kind of shop. Pictures used only by the app itself
// (double points, triple points, prize wheel) are not offered.
export const DRAWING_GROUPS: DrawingGroup[] = [
  {
    name: "rewards",
    title: "Rewards",
    drawings: [
      { name: "gift", label: "Gift" },
      { name: "tag", label: "Discount tag" },
      { name: "coupon", label: "Coupon" },
      { name: "stampcard", label: "Stamp card" },
      { name: "bagwithgift", label: "Gift with purchase" },
      { name: "ticket", label: "Ticket" },
      { name: "coin", label: "Coin" },
      { name: "star", label: "Star" },
    ],
  },
  {
    name: "shops",
    title: "Shops",
    drawings: [
      { name: "shop", label: "Shop" },
      { name: "bag", label: "Shopping bag" },
      { name: "phone", label: "Phone" },
      { name: "book", label: "Book" },
      { name: "paw", label: "Paw" },
      { name: "dumbbell", label: "Dumbbell" },
      { name: "apple", label: "Apple" },
      { name: "car", label: "Car wash" },
      { name: "flower", label: "Flowers" },
      { name: "scissors", label: "Haircut" },
      { name: "polish", label: "Nail polish" },
    ],
  },
  {
    name: "food",
    title: "Food",
    drawings: [
      { name: "coffee", label: "Coffee" },
      { name: "croissant", label: "Croissant" },
      { name: "cupcake", label: "Cupcake" },
      { name: "cookie", label: "Cookie" },
      { name: "donut", label: "Donut" },
      { name: "bread", label: "Bread" },
      { name: "pizza", label: "Pizza" },
      { name: "burger", label: "Burger" },
      { name: "fries", label: "Fries" },
      { name: "sandwich", label: "Sandwich" },
      { name: "salad", label: "Salad" },
      { name: "icecream", label: "Ice cream" },
      { name: "drink", label: "Cold drink" },
    ],
  },
  {
    name: "clothes",
    title: "Clothes",
    drawings: [
      { name: "shirt", label: "T-shirt" },
      { name: "hoodie", label: "Hoodie" },
      { name: "sweater", label: "Sweater" },
      { name: "buttonshirt", label: "Shirt" },
      { name: "blazer", label: "Blazer" },
      { name: "denimjacket", label: "Denim jacket" },
      { name: "puffer", label: "Puffer jacket" },
      { name: "jeans", label: "Jeans" },
      { name: "shorts", label: "Shorts" },
      { name: "dress", label: "Dress" },
      { name: "skirt", label: "Skirt" },
      { name: "shoe", label: "Sneakers" },
      { name: "boots", label: "Boots" },
      { name: "heels", label: "High heels" },
      { name: "cap", label: "Cap" },
      { name: "beanie", label: "Beanie" },
      { name: "socks", label: "Socks" },
      { name: "scarf", label: "Scarf" },
      { name: "gloves", label: "Gloves" },
      { name: "belt", label: "Belt" },
      { name: "tie", label: "Tie" },
      { name: "sunglasses", label: "Sunglasses" },
      { name: "handbag", label: "Handbag" },
      { name: "backpack", label: "Backpack" },
      { name: "watch", label: "Watch" },
    ],
  },
  {
    name: "smoke",
    title: "Smoke shop",
    drawings: [
      { name: "vape", label: "Disposable vape" },
      { name: "podvape", label: "Pod vape" },
      { name: "boxmod", label: "Box mod" },
      { name: "eliquid", label: "E-liquid" },
      { name: "vapepods", label: "Vape pods" },
      { name: "lighter", label: "Lighter" },
      { name: "fliplighter", label: "Flip lighter" },
      { name: "torchlighter", label: "Torch lighter" },
      { name: "lightergas", label: "Lighter gas" },
      { name: "matches", label: "Matches" },
      { name: "cigarettes", label: "Cigarettes" },
      { name: "cigar", label: "Cigar" },
      { name: "rollingpapers", label: "Rolling papers" },
      { name: "tobacco", label: "Tobacco" },
      { name: "filtertips", label: "Filter tips" },
      { name: "grinder", label: "Grinder" },
      { name: "ashtray", label: "Ashtray" },
      { name: "hookah", label: "Hookah" },
      { name: "pipe", label: "Pipe" },
      { name: "pouches", label: "Nicotine pouches" },
    ],
  },
]

export const DRAWINGS = DRAWING_GROUPS.flatMap((group) => group.drawings)

// Shop colors, given to the customer's shops in turn
export const SHOP_TONES: ShopTone[] = ["leaf", "grape", "tomato", "sun"]

export const SHOP_TONE_BORDER: Record<ShopTone, string> = {
  leaf: "border-leaf-bright",
  grape: "border-grape",
  tomato: "border-tomato",
  sun: "border-sun",
}

export const SHOP_TONE_FILL: Record<ShopTone, string> = {
  leaf: "bg-leaf-bright",
  grape: "bg-grape",
  tomato: "bg-tomato",
  sun: "bg-sun",
}
