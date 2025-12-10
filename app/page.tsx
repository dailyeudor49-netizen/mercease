import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero - Elegant minimal design */}
      <section className="bg-gradient-to-br from-rose-50 via-white to-rose-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-rose-600 font-medium mb-4">German Quality, European Reach</p>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-8">
              Wholesale Electronics Made <span className="text-rose-600">Simple</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              From our Berlin warehouse to your doorstep. Quality consumer electronics for retailers who demand excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products" className="px-10 py-4 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-lg transition shadow-lg shadow-rose-600/25">
                View Products
              </Link>
              <Link href="/contact" className="px-10 py-4 border-2 border-gray-200 hover:border-rose-300 text-gray-700 font-semibold rounded-lg transition">
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "3,500+", label: "Products" },
            { value: "750+", label: "Partners" },
            { value: "10", label: "Years" },
            { value: "24h", label: "Germany Delivery" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl font-bold text-rose-400">{stat.value}</div>
              <div className="text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Product Range</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Carefully selected electronics from trusted manufacturers</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: "🎵", name: "Audio", desc: "Speakers & Headphones" },
              { icon: "🔋", name: "Power", desc: "Chargers & Batteries" },
              { icon: "⌚", name: "Wearables", desc: "Watches & Trackers" },
              { icon: "📱", name: "Mobile", desc: "Cases & Accessories" },
              { icon: "💻", name: "Computing", desc: "Peripherals & Hubs" },
              { icon: "🏠", name: "Home", desc: "Smart Devices" },
            ].map((cat, i) => (
              <Link key={i} href={`/products#${cat.name.toLowerCase()}`} className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-rose-200 hover:shadow-xl transition-all text-center">
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-rose-600">{cat.name}</h3>
                <p className="text-gray-400 text-sm">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Choose Mercease</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                As a German-based distributor, we combine efficiency with quality. Our Berlin warehouse serves as the central hub for fast, reliable deliveries across Europe.
              </p>
              <div className="space-y-4">
                {[
                  "24-hour delivery within Germany",
                  "48-hour delivery to rest of Europe",
                  "Quality inspection on all products",
                  "Dedicated German support team",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-rose-100 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-rose-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { title: "Fast Shipping", desc: "Same-day dispatch for orders before 2PM" },
                { title: "Quality First", desc: "Every item inspected before shipping" },
                { title: "Fair Pricing", desc: "Transparent costs, no hidden fees" },
                { title: "Expert Support", desc: "Native German-speaking team" },
              ].map((feature, i) => (
                <div key={i} className="p-6 bg-white rounded-xl shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-rose-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Become a Partner</h2>
          <p className="text-rose-100 text-lg mb-10 max-w-2xl mx-auto">
            Join 750+ retailers across Europe. No minimum order for new partners, flexible payment options available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-10 py-4 bg-white text-rose-600 font-semibold rounded-lg hover:bg-rose-50 transition">
              Request Quote
            </Link>
            <a href="mailto:info@mercease.com" className="px-10 py-4 bg-rose-700 text-white font-semibold rounded-lg hover:bg-rose-800 transition">
              info@mercease.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
