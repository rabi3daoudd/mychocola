"use client"

import { useState } from "react"
import Image from "next/image"

type MenuItem = {
  id: number
  name: string
  price: string
  oldPrice?: string
  category: string
  image: string
  description?: string
  rating?: string
  ratingCount?: number
  offer?: string
  isFeatured?: boolean
  isOffer?: boolean
}

const menuCategories = [
  "ALL MENU",
  "FEATURED ITEMS",
  "OFFERS",
  "STRAWBERRY CUPS",
  "WAFFLES",
  "PANCAKES (CREPES)",
  "COLD PRESS JUICES (16 OZ)",
  "CREPE IN A BOWL",
  "SANDWICH (PANINIS) HALAL",
  "SAVORY CREPE & BREAKFAST (HALAL)",
  "ICE-CREAM",
  "SMOOTHIES",
  "COCKTAILS",
  "MILKSHAKES",
  "COFFEE & TEA",
  "CHAMOY (NEW)",
]

const menuImagePool = [
  "/oh-my/mychocola_1756050010_3706338575061401365_50193279086.jpg",
  "/oh-my/IMG_6256-2.jpeg",
  "/oh-my/IMG_6254-1.jpeg",
  "/oh-my/IMG_6261-768x1024.jpeg",
  "/oh-my/WhatsApp-Image-2023-05-23-at-2.42.49-AM.jpeg",
  "/oh-my/mychocola_1746138080_3623191282449937590_50193279086.jpg",
]

const rawMenuItems: Omit<MenuItem, "image">[] = [
  {
    id: 1,
    name: "Kinder Crepe",
    price: "21.99",
    category: "PANCAKES (CREPES)",
    description: "bananas, and strawberry topped with chocolate",
    rating: "90%",
    ratingCount: 377,
    isFeatured: true,
    isOffer: true,
    offer: "Buy 1, get 1 free",
  },
  {
    id: 2,
    name: "Kinder Bueno Waffle",
    price: "23.99",
    category: "WAFFLES",
    description: "Belgium chocolate waffle topped with Bueno pieces and a scoop of creamy vanilla ice cream.",
    rating: "89%",
    ratingCount: 108,
    isFeatured: true,
    isOffer: true,
    offer: "Buy 1, get 1 free",
  },
  {
    id: 3,
    name: "Choco-Fruit Crepe",
    price: "19.99",
    category: "PANCAKES (CREPES)",
    description: "pineapple, strawberries, bananas, and mixed berries topped with milky chocolate.",
    rating: "92%",
    ratingCount: 120,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Dubai choco crepe",
    price: "22.99",
    category: "PANCAKES (CREPES)",
    description: "Crepe with pistachio knafeh, topped with white and milk Belgian chocolate and pistachio.",
    rating: "75%",
    ratingCount: 8,
    isFeatured: true,
  },
  {
    id: 5,
    name: "The Lotus",
    price: "18.99",
    category: "PANCAKES (CREPES)",
    description: "strawberries, drizzled with chocolate and sprinkled with crunchy biscuits.",
    rating: "91%",
    ratingCount: 73,
    isFeatured: true,
  },
  {
    id: 6,
    name: "Strawberry Chocolate Cup",
    price: "12.99",
    category: "STRAWBERRY CUPS",
    description: "Indulge in layers of rich chocolate and fresh strawberries for a delightful dessert experience.",
    rating: "83%",
    ratingCount: 24,
    isFeatured: true,
    isOffer: true,
    offer: "Buy 1, get 1 free",
  },
  {
    id: 7,
    name: "Mango Smoothie",
    price: "10.99",
    category: "SMOOTHIES",
    description: "Mango chunks blended with creamy frozen yogurt for a refreshing treat.",
    rating: "100%",
    ratingCount: 29,
    isFeatured: true,
  },
  {
    id: 8,
    name: "Double Chocolate",
    price: "20.99",
    category: "PANCAKES (CREPES)",
    description: "bananas topped with chocolate.",
    rating: "94%",
    ratingCount: 36,
    isFeatured: true,
  },
  {
    id: 9,
    name: "Ashta fruit platter",
    price: "20.99",
    category: "PANCAKES (CREPES)",
    description: "Creamy ashta adorned with fresh fruits, crunchy nuts, and a drizzle of honey.",
    rating: "91%",
    ratingCount: 12,
    isFeatured: true,
  },
  {
    id: 10,
    name: "Ferrero Rocher Milkshake",
    price: "10.99",
    category: "MILKSHAKES",
    description: "Creamy blend of Ferrero Rocher chocolates, creating a rich and indulgent milkshake experience.",
    rating: "95%",
    ratingCount: 22,
    isFeatured: true,
  },
  {
    id: 11,
    name: "Strawberry Cheesecake Crepe",
    price: "20.99",
    category: "PANCAKES (CREPES)",
    description: "Crepe filled with strawberry jam, cheesecake pieces, Belgian chocolate, and strawberry sauce.",
    rating: "89%",
    ratingCount: 91,
    isFeatured: true,
  },
  {
    id: 12,
    name: "Avocado Royal",
    price: "14.99",
    category: "COCKTAILS",
    description: "Nutella-blended avocado topped with achta, split almonds, and pistachios for a unique flavor twist.",
    rating: "90%",
    ratingCount: 11,
    isFeatured: true,
  },
  {
    id: 13,
    name: "Mango Chamoy",
    price: "10.99",
    category: "CHAMOY (NEW)",
    isFeatured: true,
  },
  {
    id: 14,
    name: "Cuba",
    price: "15.99",
    category: "COCKTAILS",
    description: "Fresh fruits topped with achta, honey, split almonds, and pistachios.",
    rating: "100%",
    ratingCount: 6,
    isFeatured: true,
  },
  {
    id: 15,
    name: "Ferrero Rocher Waffle",
    price: "19.99",
    category: "WAFFLES",
    description: "Indulge in Rocher chocolate waffles, topped with strawberries, Belgian chocolate, and a scoop of ice cream.",
    rating: "90%",
    ratingCount: 132,
    isFeatured: true,
    isOffer: true,
    offer: "Buy 1, get 1 free",
  },
  {
    id: 16,
    name: "Triple Chocolate",
    price: "18.99",
    category: "WAFFLES",
    description: "A waffle topped with milk, dark, and white chocolate for a triple chocolate delight.",
    rating: "90%",
    ratingCount: 74,
    isFeatured: true,
    isOffer: true,
    offer: "Buy 1, get 1 free",
  },
  {
    id: 17,
    name: "Honey Waffle",
    price: "15.99",
    category: "WAFFLES",
    offer: "Contains nuts",
    isOffer: true,
  },
  {
    id: 18,
    name: "Tasty Fruit",
    price: "20.99",
    category: "WAFFLES",
    description: "Pineapple, strawberries, and bananas drizzled with chocolate, served with vanilla ice cream.",
    rating: "96%",
    ratingCount: 31,
    isOffer: true,
  },
  {
    id: 19,
    name: "Oreo Waffle",
    price: "18.99",
    category: "WAFFLES",
    description: "Waffle topped with crushed Oreo cookies and banana.",
    isOffer: true,
  },
  {
    id: 20,
    name: "Honey Fruit Waffle",
    price: "20.99",
    category: "WAFFLES",
    description: "Topped with achta, assorted fruits, nuts, and honey.",
    isOffer: true,
  },
  {
    id: 21,
    name: "Biscuit Oreo",
    price: "18.99",
    category: "PANCAKES (CREPES)",
    description: "Bananas and Oreo biscuit topped with creamy vanilla ice cream and smooth milky chocolate.",
    rating: "87%",
    ratingCount: 33,
  },
  {
    id: 22,
    name: "Classic Crepe",
    price: "19.99",
    category: "PANCAKES (CREPES)",
    description: "Nutella base drizzled with rich white and milk Belgian chocolate.",
    rating: "66%",
    ratingCount: 3,
  },
  {
    id: 23,
    name: "Kinder Bowl",
    price: "18.99",
    category: "CREPE IN A BOWL",
    rating: "95%",
    ratingCount: 22,
  },
  {
    id: 24,
    name: "Biscoff Bowl",
    price: "18.99",
    category: "CREPE IN A BOWL",
    description: "Crepe ribbons with strawberries, biscoff crumbs, vanilla ice cream, and chocolate drizzle.",
    rating: "85%",
    ratingCount: 20,
  },
  {
    id: 25,
    name: "Choco Bowl",
    price: "18.99",
    category: "CREPE IN A BOWL",
    description: "Crepe with strawberry, banana, pineapple, blueberry, vanilla ice cream, and chocolate drizzle.",
    rating: "83%",
    ratingCount: 6,
  },
  {
    id: 26,
    name: "Oreo Bowl",
    price: "18.99",
    category: "CREPE IN A BOWL",
    description: "Crepe with banana, Oreo, vanilla ice cream, and milk & white chocolate drizzle.",
    rating: "83%",
    ratingCount: 6,
  },
  {
    id: 27,
    name: "Strawnana",
    price: "13.29",
    oldPrice: "18.99",
    category: "CREPE IN A BOWL",
    description: "Strawberry and banana with milk and white chocolate.",
    offer: "30% off",
    isOffer: true,
  },
  {
    id: 28,
    name: "Apple juice",
    price: "9.99",
    category: "COLD PRESS JUICES (16 OZ)",
    rating: "100%",
    ratingCount: 4,
  },
  {
    id: 29,
    name: "UP BEET",
    price: "10.99",
    category: "COLD PRESS JUICES (16 OZ)",
    description: "Beets, pineapple, and ginger blend.",
    rating: "100%",
    ratingCount: 5,
  },
  {
    id: 30,
    name: "ORANGE CARROT",
    price: "9.99",
    category: "COLD PRESS JUICES (16 OZ)",
    description: "Orange and carrot with a healthy boost.",
  },
  {
    id: 31,
    name: "Carrot Juice",
    price: "9.99",
    category: "COLD PRESS JUICES (16 OZ)",
    description: "Freshly squeezed carrot juice.",
  },
  {
    id: 32,
    name: "Orange juice",
    price: "10.00",
    category: "COLD PRESS JUICES (16 OZ)",
    description: "Freshly squeezed orange juice.",
  },
  {
    id: 33,
    name: "Fire Fly",
    price: "10.99",
    category: "COLD PRESS JUICES (16 OZ)",
    description: "Refreshing blend of apple, lemon, and ginger.",
    isOffer: true,
    offer: "Popular",
  },
  {
    id: 34,
    name: "Turkey and Avocado Sandwich",
    price: "11.99",
    category: "SANDWICH (PANINIS) HALAL",
    description: "Turkey, avocado, tomatoes, lettuce, and mayo in a fresh sandwich.",
    rating: "90%",
    ratingCount: 21,
  },
  {
    id: 35,
    name: "Turkey Sandwich",
    price: "11.99",
    category: "SANDWICH (PANINIS) HALAL",
    description: "Halal turkey with tomatoes, lettuce, and chipotle mayo.",
    rating: "92%",
    ratingCount: 13,
  },
  {
    id: 36,
    name: "Classic Grilled Cheese",
    price: "9.99",
    category: "SANDWICH (PANINIS) HALAL",
    description: "Halal grilled cheese sandwich with a golden crust and gooey cheese.",
    rating: "100%",
    ratingCount: 7,
  },
  {
    id: 37,
    name: "Turkey Avocado Crepe",
    price: "18.99",
    category: "SAVORY CREPE & BREAKFAST (HALAL)",
    description: "Sliced turkey with avocado, cheese, lettuce, tomatoes, and mayo in a savory crepe.",
    rating: "87%",
    ratingCount: 8,
  },
  {
    id: 38,
    name: "Ice-Cream (8oz) cup",
    price: "9.99",
    category: "ICE-CREAM",
    rating: "94%",
    ratingCount: 18,
  },
  {
    id: 39,
    name: "Strawberry Smoothie",
    price: "9.99",
    category: "SMOOTHIES",
    description: "Refreshing blend of strawberries for a naturally sweet and fruity delight.",
    rating: "91%",
    ratingCount: 12,
  },
  {
    id: 40,
    name: "Strawberry Banana Smoothie",
    price: "9.99",
    category: "SMOOTHIES",
    description: "Refreshing blend of strawberries and bananas.",
    rating: "100%",
    ratingCount: 14,
  },
  {
    id: 41,
    name: "Pinacolada Smoothie",
    price: "10.99",
    category: "SMOOTHIES",
    description: "Tropical blend of pineapple and coconut.",
    rating: "85%",
    ratingCount: 7,
  },
  {
    id: 42,
    name: "Passion Fruit / Pineapple Smoothie",
    price: "9.99",
    category: "SMOOTHIES",
    description: "Tropical blend of passion fruit and pineapple.",
    rating: "100%",
    ratingCount: 10,
  },
  {
    id: 43,
    name: "Strawberry Pineapple Smoothie",
    price: "9.99",
    category: "SMOOTHIES",
    description: "Refreshing blend of strawberries and pineapple.",
    rating: "100%",
    ratingCount: 12,
  },
  {
    id: 44,
    name: "Pineapple Mango Smoothie",
    price: "9.99",
    category: "SMOOTHIES",
    description: "Blend of pineapple and mango purees.",
    rating: "100%",
    ratingCount: 5,
  },
  {
    id: 45,
    name: "Pineapple Smoothie",
    price: "9.99",
    category: "SMOOTHIES",
    description: "Vanilla frozen yogurt blended with juicy pineapple chunks.",
  },
  {
    id: 46,
    name: "Mango Tango",
    price: "14.99",
    category: "COCKTAILS",
    description: "Mango and strawberry juices with fruit chunks.",
    rating: "89%",
    ratingCount: 28,
  },
  {
    id: 47,
    name: "Tahiti",
    price: "14.99",
    category: "COCKTAILS",
    description: "Bananas, pineapple, and strawberry juice topped with creamy vanilla ice cream and whipped cream.",
    rating: "100%",
    ratingCount: 13,
  },
  {
    id: 48,
    name: "Avocado",
    price: "14.99",
    category: "COCKTAILS",
    description: "Avocado blended with achta, drizzled with honey, and topped with crunchy nuts.",
    rating: "92%",
    ratingCount: 13,
    offer: "Contains nuts",
  },
  {
    id: 49,
    name: "Avocado Special",
    price: "14.99",
    category: "COCKTAILS",
    description: "Avocado with mango or strawberries, achta honey, split almonds, and pistachio.",
    rating: "66%",
    ratingCount: 12,
  },
  {
    id: 50,
    name: "SUPER JUICE",
    price: "14.99",
    category: "COCKTAILS",
    description: "A layer of avocado juice and strawberry juice with fresh strawberry toppings.",
    rating: "100%",
    ratingCount: 6,
  },
  {
    id: 51,
    name: "Cocktail Juice",
    price: "14.99",
    category: "COCKTAILS",
    description: "Fresh fruit blend topped with achta, honey, split almonds, and pistachios.",
    rating: "83%",
    ratingCount: 6,
  },
  {
    id: 52,
    name: "Kinder Bueno Milkshake",
    price: "9.95",
    category: "MILKSHAKES",
    description: "Creamy milkshake blended with Kinder Bueno for a rich, chocolatey delight.",
    rating: "87%",
    ratingCount: 93,
  },
  {
    id: 53,
    name: "Strawberry Milkshake",
    price: "9.95",
    category: "MILKSHAKES",
    description: "Creamy strawberry milkshake, a refreshing blend of ripe strawberries.",
    rating: "96%",
    ratingCount: 32,
  },
  {
    id: 54,
    name: "Oreo Milkshake",
    price: "9.95",
    category: "MILKSHAKES",
    description: "Creamy blend of Oreo cookies and milk.",
    rating: "92%",
    ratingCount: 26,
  },
  {
    id: 55,
    name: "Lotus Milkshake",
    price: "9.95",
    category: "MILKSHAKES",
    description: "Creamy lotus milkshake, a delightful blend of rich flavors.",
    rating: "100%",
    ratingCount: 11,
  },
  {
    id: 56,
    name: "KitKat Milkshake",
    price: "9.99",
    category: "MILKSHAKES",
    description: "Creamy milkshake blended with KitKat for a chocolatey treat.",
    rating: "88%",
    ratingCount: 17,
  },
  {
    id: 57,
    name: "Banana Milkshake",
    price: "9.95",
    category: "MILKSHAKES",
    description: "Creamy blend of ripe bananas.",
    rating: "100%",
    ratingCount: 9,
  },
  {
    id: 58,
    name: "Smarties Milkshake",
    price: "9.95",
    category: "MILKSHAKES",
    description: "Creamy milkshake blended with Smarties for a colorful sweet treat.",
    rating: "100%",
    ratingCount: 3,
  },
  {
    id: 59,
    name: "Coffee Milkshake",
    price: "9.99",
    category: "MILKSHAKES",
    description: "Creamy blend of coffee and milk.",
    rating: "87%",
    ratingCount: 8,
  },
  {
    id: 60,
    name: "Cotton Candy Milkshake",
    price: "9.99",
    category: "MILKSHAKES",
    description: "A delightful milkshake with a sweet cotton candy twist.",
  },
  {
    id: 61,
    name: "Vanilla Milkshake",
    price: "10.99",
    category: "MILKSHAKES",
    description: "Creamy vanilla delight blended to perfection.",
    rating: "100%",
    ratingCount: 4,
  },
  {
    id: 62,
    name: "Chocolate Milkshake",
    price: "9.99",
    category: "MILKSHAKES",
    description: "Creamy blend of rich chocolate and milk.",
    rating: "100%",
    ratingCount: 9,
  },
  {
    id: 63,
    name: "Latte Macchiato",
    price: "4.50",
    category: "COFFEE & TEA",
    description: "Rich espresso layered with steamed milk.",
    rating: "75%",
    ratingCount: 8,
  },
  {
    id: 64,
    name: "Hot Chocolate",
    price: "6.50",
    category: "COFFEE & TEA",
    description: "Rich and creamy hot chocolate.",
    rating: "61%",
    ratingCount: 21,
  },
  {
    id: 65,
    name: "Cappuccino",
    price: "4.50",
    category: "COFFEE & TEA",
    description: "Rich, creamy espresso topped with velvety steamed milk foam.",
    rating: "88%",
    ratingCount: 9,
  },
  {
    id: 66,
    name: "Chamomile Tea",
    price: "3.00",
    category: "COFFEE & TEA",
    description: "Soothing chamomile tea.",
    rating: "100%",
    ratingCount: 3,
  },
  {
    id: 67,
    name: "Peppermint Tea",
    price: "3.00",
    category: "COFFEE & TEA",
    description: "Refreshing peppermint tea.",
    rating: "100%",
    ratingCount: 3,
  },
  {
    id: 68,
    name: "Orange Pekoe Tea",
    price: "3.00",
    category: "COFFEE & TEA",
    description: "A classic tea with a bright, brisk flavor.",
  },
  {
    id: 69,
    name: "Green Tea",
    price: "3.00",
    category: "COFFEE & TEA",
    description: "Refreshing and soothing.",
  },
  {
    id: 70,
    name: "Espresso",
    price: "3.00",
    category: "COFFEE & TEA",
    description: "Rich, bold espresso crafted for a perfect pick-me-up.",
  },
  {
    id: 71,
    name: "Doppio",
    price: "3.50",
    category: "COFFEE & TEA",
    description: "2 bold espresso shots.",
  },
  {
    id: 72,
    name: "Watermelon Chamoy",
    price: "10.99",
    category: "CHAMOY (NEW)",
    description: "Refreshing watermelon with a tangy chamoy twist.",
  },
  {
    id: 73,
    name: "Pineapple Chamoy",
    price: "10.99",
    category: "CHAMOY (NEW)",
    description: "Sweet and tangy pineapple with a hint of chamoy.",
  },
]

const menuItems: MenuItem[] = rawMenuItems.map((item, index) => ({
  ...item,
  image: menuImagePool[index % menuImagePool.length],
}))

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("ALL MENU")

  const filteredItems =
    activeCategory === "ALL MENU"
      ? menuItems
      : activeCategory === "FEATURED ITEMS"
        ? menuItems.filter((item) => item.isFeatured)
        : activeCategory === "OFFERS"
          ? menuItems.filter((item) => item.isOffer)
          : menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="relative w-full bg-brand-cream py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-6xl lg:text-8xl font-[700] text-brand-brown mb-12 tracking-tight uppercase">
          OUR SWEET MENU
        </h2>

        <div className="flex flex-wrap gap-4 mb-16">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-md font-bold text-sm lg:text-base uppercase tracking-tight transition-all ${
                activeCategory === category
                  ? "bg-brand-red text-white"
                  : "bg-transparent text-brand-red border-2 border-brand-red hover:bg-brand-red hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {activeCategory === "DESSERT CUPS" && (
          <div className="mb-8 p-6 bg-white rounded-lg border-2 border-brand-red">
            <p className="text-brand-brown font-bold text-lg mb-2 tracking-tight">
              Our dessert cups are layered fresh and finished to order.
            </p>
            <p className="text-brand-brown text-sm tracking-tight">Add extra chocolate sauce or fruit topping for $1 CAD.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-4">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg max-w-[180px]">
                  <span className="text-brand-red font-bold text-lg block">$ {item.price}</span>
                  {item.oldPrice && <span className="text-xs text-brand-brown line-through">$ {item.oldPrice}</span>}
                  {item.offer && <span className="block text-xs font-semibold mt-1 text-brand-red">{item.offer}</span>}
                </div>
              </div>
              <h3 className="text-xl font-[700] text-brand-brown tracking-tight uppercase">{item.name}</h3>
              {item.description && <p className="text-sm text-brand-brown mt-2 leading-relaxed">{item.description}</p>}
              {(item.rating || item.ratingCount) && (
                <p className="text-xs text-brand-brown/80 mt-2">
                  {item.rating} {item.ratingCount ? `(${item.ratingCount})` : ""}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
