"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header({ scrolled }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-sm border-b border-accent/20" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">PH</span>
            </div>
            <span className="text-xl font-bold hidden sm:inline">Purple Haze</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="#products" className="hover:text-accent transition-colors">
              Products
            </Link>
            <Link href="#about" className="hover:text-accent transition-colors">
              About
            </Link>
            <Link href="#contact" className="hover:text-accent transition-colors">
              Contact
            </Link>
            <button className="px-6 py-2 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-colors font-medium">
              Enter Store
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <a href="#products" className="block py-2 hover:text-accent">
              Products
            </a>
            <a href="#about" className="block py-2 hover:text-accent">
              About
            </a>
            <a href="#contact" className="block py-2 hover:text-accent">
              Contact
            </a>
            <button className="w-full mt-4 px-6 py-2 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-colors font-medium">
              Enter Store
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
