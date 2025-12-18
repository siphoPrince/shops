"use client"

export default function ProductCard({ product, hovered, onHover, onLeave }) {
  return (
    <div className="group cursor-pointer" onMouseEnter={onHover} onMouseLeave={onLeave}>
      <div className="relative mb-4 overflow-hidden rounded-lg aspect-[3/4]">
        {/* Product Image */}
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 transition-all duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full">
              {product.badge}
            </span>
          </div>
        )}

        {/* CTA Button */}
        <div
          className={`absolute inset-0 flex items-end justify-center pb-6 transition-all duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}
        >
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors">
            View Details
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground font-medium">{product.category}</p>
        <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">{product.name}</h3>
        <p className="text-xl font-bold text-accent">{product.price}</p>
      </div>
    </div>
  )
}
