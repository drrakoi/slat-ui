const rnd = (() => {
  let s = 7
  return () => (s = (s * 16807) % 2147483647) / 2147483647
})()
const pick = <T>(a: T[]) => a[Math.floor(rnd() * a.length)]!
const A = [
  "North",
  "Harbour",
  "Olive",
  "Paper",
  "Stone",
  "Linden",
  "Copper",
  "Maple",
  "River",
  "Salt",
  "Field",
  "Glass",
  "Cedar",
  "Union",
  "Marble",
  "Hazel",
  "Signal",
  "Quarry",
  "Tidal",
  "Ember",
]
const B = ["Studio", "Press", "Gallery", "Books", "Theatre", "Cafe", "Records", "School", "Museum", "Market"]
export const customers = Array.from({ length: 10000 }, (_, i) => ({
  value: `c${i}`,
  label: `${A[i % 20]} ${B[Math.floor(i / 20) % 10]} ${Math.floor(i / 200) + 1}`,
  hint: pick(["Tirana", "Durres", "Vlore", "Shkoder", "Korce"]),
}))
export type Order = {
  id: string
  customer: string
  item: string
  copies: number
  total: number
  status: "Queued" | "Printing" | "Shipped"
  due: string
}
export const orders: Order[] = Array.from({ length: 10000 }, (_, i) => {
  const copies = 10 + Math.floor(rnd() * 490)
  return {
    id: `P-${10000 + i}`,
    customer: customers[Math.floor(rnd() * 400)]!.label,
    item: pick([
      "Poster 500 by 700",
      "Programme, 24 pages",
      "Postcard set",
      "Book jacket",
      "Menu, folded",
      "Exhibition label",
    ]),
    copies,
    total: Math.round(copies * (1.4 + rnd() * 5)),
    status: pick(["Queued", "Printing", "Shipped"]),
    due: new Date(Date.UTC(2027, 0, 4 + Math.floor(rnd() * 80))).toISOString().slice(0, 10),
  }
})
export const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({
  label,
  value: [320, 410, 385, 520, 610, 240, 90][i]!,
}))
