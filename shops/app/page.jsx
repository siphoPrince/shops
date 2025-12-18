"use client"

import { useState, useEffect } from "react"
import Header from "../components/header"
import Hero from "../components/hero"
import ProductGrid from "../components/product-grid"
import Features from "../components/features"
import Footer from "../components/footer"

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Header scrolled={scrolled} />
      <Hero />
      <ProductGrid />
      <Features />
      <Footer />
    </div>
  )
}
