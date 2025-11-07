import React from 'react';
import { watches } from '@/data/watches';
import ProductCard from '@/components/product/ProductCard';
import Newsletter from '@/components/ui/Newsletter';

export const metadata = {
  title: 'Watch Collection | Mount West Watch Co.',
  description: 'Explore our complete collection of Swiss automatic watches. Peak Collection and Expedition Series featuring Sellita SW200 movements.',
};

export default function ProductsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">The Collection</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Four distinctive timepieces engineered for adventure. Each featuring
            Swiss Sellita SW200 movements and premium materials.
          </p>
          <p className="mt-4 text-copper-400 font-medium">
            Pre-orders available now • Shipping March 2026
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {watches.map((watch) => (
              <ProductCard key={watch.id} watch={watch} />
            ))}
          </div>
        </div>
      </section>

      {/* Collection Info */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Two Collections, One Philosophy
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-2xl font-bold mb-4 text-forest-800">
                  Peak Collection
                </h3>
                <p className="text-slate-600 mb-4">
                  Classic design meets modern engineering. The Peak Collection
                  represents our core philosophy of refined tool watches suitable
                  for any environment.
                </p>
                <ul className="text-slate-600 space-y-2">
                  <li>• 40-42mm case sizes</li>
                  <li>• Stainless steel & bronze options</li>
                  <li>• 100-200m water resistance</li>
                  <li>• Starting at $1,450</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-2xl font-bold mb-4 text-forest-800">
                  Expedition Series
                </h3>
                <p className="text-slate-600 mb-4">
                  Purpose-built for performance. The Expedition Series pushes
                  boundaries with advanced materials and bold design choices.
                </p>
                <ul className="text-slate-600 space-y-2">
                  <li>• 40-41mm optimized sizing</li>
                  <li>• DLC coating & titanium</li>
                  <li>• 150m water resistance</li>
                  <li>• Starting at $1,525</li>
                </ul>
              </div>
            </div>

            <div className="bg-forest-900 text-white p-8 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">
                Every Watch Includes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div>
                  <p className="font-semibold mb-1">Swiss Movement</p>
                  <p className="text-forest-100 text-sm">Sellita SW200-1 Automatic</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Warranty</p>
                  <p className="text-forest-100 text-sm">5-Year International Coverage</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Presentation</p>
                  <p className="text-forest-100 text-sm">Premium Watch Box & Papers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}
