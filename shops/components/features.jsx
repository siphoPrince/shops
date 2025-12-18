export default function Features() {
  const features = [
    {
      number: "01",
      title: "Vetted Selection",
      description:
        "Every product is rigorously tested and verified for quality, potency, and safety by industry experts.",
    },
    {
      number: "02",
      title: "Expert Guidance",
      description:
        "Our knowledgeable staff provides personalized recommendations tailored to your preferences and needs.",
    },
    {
      number: "03",
      title: "Premium Experience",
      description:
        "From boutique cultivators to artisan manufacturers, we partner only with the finest in the industry.",
    },
  ]

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-muted-foreground max-w-2xl text-lg">
            We're committed to excellence in every aspect of your experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="mb-6">
                <span className="text-5xl sm:text-6xl font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  {feature.number}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
