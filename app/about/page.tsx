import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = { title: "About", description: "About Mercease - German wholesale electronics distributor." };

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-rose-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Mercease</h1>
          <p className="text-gray-600">Berlin-based electronics distributor since 2014</p>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Founded in Berlin in 2014, Mercease has grown from a small importer to one of Germany&apos;s leading wholesale electronics distributors.</p>
                <p>We serve over 750 retail partners across Europe, offering a carefully curated selection of 3,500+ products from trusted manufacturers.</p>
                <p>Our commitment to German precision and efficiency means reliable deliveries, consistent quality, and exceptional service.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[{ num: "10+", label: "Years" }, { num: "3,500+", label: "Products" }, { num: "750+", label: "Partners" }, { num: "14", label: "Countries" }].map((stat, i) => (
                <div key={i} className="p-8 bg-rose-50 rounded-2xl text-center">
                  <div className="text-3xl font-bold text-rose-600">{stat.num}</div>
                  <div className="text-gray-600 text-sm mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-rose-600 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Partner With Us</h2>
          <p className="text-rose-100 mb-8">Join our growing network of European retailers</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-white text-rose-600 font-semibold rounded-lg hover:bg-rose-50 transition">Get Started</Link>
        </div>
      </section>
    </div>
  );
}
