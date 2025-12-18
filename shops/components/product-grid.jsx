"use client"

import { useState } from "react"
import ProductCard from "./product-card"

const products = [
  {
    id: 1,
    name: "Golden Leaf OG",
    category: "Flower",
    price: "R45",
    image: "/premium-cannabis-flower-golden.jpg",
    badge: "Premium",
  },
  {
    id: 2,
    name: "Cosmic Dream",
    category: "Concentrate",
    price: "R65",
    image: "/cannabis-concentrate-shatter.jpg",
    badge: "New",
  },
  {
    id: 3,
    name: "Zen Vibes Edible",
    category: "Edibles",
    price: "R20",
    image: "/cannabis-edible-gummies.jpg",
    badge: "",
  },
  {
    id: 4,
    name: "Pure Extract Oil",
    category: "Oil",
    price: "R55",
    image: "/cannabis-oil-extract.jpg",
    badge: "",
  },
  {
    id: 5,
    name: "Forest Chill Pre-Roll",
    category: "Pre-Rolls",
    price: "R12",
    image: "/cannabis-preroll-joint.jpg",
    badge: "",
  },
  {
    id: 6,
    name: "Aurora Cartridge",
    category: "Vape",
    price: "R50",
    image: "/cannabis-vape-cartridge.jpg",
    badge: "Top Seller",
  },
]

export default function ProductGrid() {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section id="products" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-balance">Curated Collection</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Hand-selected premium products from the finest cultivators and manufacturers
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              hovered={hoveredId === product.id}
              onHover={() => setHoveredId(product.id)}
              onLeave={() => setHoveredId(null)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
