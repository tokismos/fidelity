import { DrawingName, PastelTone } from "@/types"

// Every drawing an owner can pick, in the order of the picker: the ones that fit any shop first,
// then by kind of shop. The label is read by screen readers.
export const DRAWINGS: { name: DrawingName; label: string }[] = [
  { name: "shop", label: "Shop" },
  { name: "bag", label: "Shopping bag" },
  { name: "gift", label: "Gift" },
  { name: "tag", label: "Discount tag" },
  { name: "star", label: "Star" },
  { name: "shirt", label: "T-shirt" },
  { name: "shoe", label: "Shoe" },
  { name: "phone", label: "Phone" },
  { name: "book", label: "Book" },
  { name: "scissors", label: "Scissors" },
  { name: "polish", label: "Nail polish" },
  { name: "flower", label: "Flower" },
  { name: "car", label: "Car" },
  { name: "paw", label: "Paw" },
  { name: "dumbbell", label: "Dumbbell" },
  { name: "vape", label: "Vape" },
  { name: "coffee", label: "Coffee" },
  { name: "croissant", label: "Croissant" },
  { name: "cupcake", label: "Cupcake" },
  { name: "pizza", label: "Pizza" },
  { name: "burger", label: "Burger" },
  { name: "icecream", label: "Ice cream" },
  { name: "apple", label: "Apple" },
]

// Card fills, given to the customer's shops in turn
export const PASTEL_TONES: PastelTone[] = ["peach", "butter", "blush", "mint"]

export const PASTEL_CLASS: Record<PastelTone, string> = {
  peach: "bg-peach",
  butter: "bg-butter",
  blush: "bg-blush",
  mint: "bg-mint",
}
