import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Newsletter from '@/components/ui/Newsletter';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'About Us | Mount West Watch Co.',
  description: 'Learn about Mount West Watch Co. - where Swiss precision meets American adventure. Our story, values, and commitment to creating exceptional timepieces.',
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1920&q=80"
            alt="Mountain peak at sunset"
            fill
            className="object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 text-center text-white container-custom">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto">
            Born from adventure, built for precision
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Where Precision Meets Adventure
            </h2>

            <p className="text-lg text-slate-600 mb-6">
              Mount West Watch Co. was founded on a simple observation: the watches that
              performed best in extreme conditions often sacrificed elegance, while
              refined timepieces weren't built for real adventure. We set out to bridge
              that gap.
            </p>

            <p className="text-lg text-slate-600 mb-6">
              Our name honors the great western mountain ranges of North America—the
              Rockies, the Cascades, the Sierra Nevada—where some of Earth's most
              challenging terrain tests both human endurance and equipment reliability.
              These peaks inspired our design philosophy: form and function in perfect
              balance.
            </p>

            <p className="text-lg text-slate-600 mb-6">
              We believe a great watch should be at home in the boardroom and the
              backcountry. It should tell time with Swiss precision whether you're
              presenting to clients or summiting a 14,000-foot peak. This isn't about
              compromise—it's about engineering excellence that serves every aspect of
              a modern, adventurous life.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-forest-900 text-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-copper-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Uncompromising Quality</h3>
              <p className="text-forest-100">
                Every watch features Swiss Sellita movements, sapphire crystals, and
                premium materials. We don't cut corners.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-copper-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Accessible Luxury</h3>
              <p className="text-forest-100">
                By selling direct to consumer, we offer Swiss-made watches at prices
                that respect your investment.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-copper-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Tested at Altitude</h3>
              <p className="text-forest-100">
                Every design undergoes real-world testing in Rocky Mountain conditions
                to ensure performance when it matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Movement */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80"
                alt="Watch movement"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Swiss Heart, American Soul</h2>
              <p className="text-lg text-slate-600 mb-4">
                At the core of every Mount West watch beats a Swiss Sellita SW200-1
                automatic movement. This legendary caliber represents over a century
                of Swiss horological expertise, offering 26 jewels, 28,800 vibrations
                per hour, and proven reliability.
              </p>
              <p className="text-lg text-slate-600 mb-4">
                We pair this Swiss precision with American design sensibilities:
                bold, functional, and purpose-driven. The result is a watch that
                honors tradition while embracing modern adventure.
              </p>
              <p className="text-lg text-slate-600">
                Every movement is regulated and tested to ensure accuracy within
                COSC standards, then certified by our watchmakers before assembly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            Built to Last a Lifetime
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-forest-800">Materials</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  316L surgical-grade stainless steel cases
                </li>
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  Sapphire crystals with anti-reflective coating
                </li>
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  Premium bronze and titanium alloys
                </li>
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  Swiss Super-LumiNova for visibility
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-forest-800">Construction</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  Screw-down crowns for water resistance
                </li>
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  Multi-piece case construction
                </li>
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  Precision-machined finishing
                </li>
                <li className="flex items-start">
                  <span className="text-copper-600 mr-2">•</span>
                  Quick-release strap systems
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-slate-600 mb-6">
              Every watch comes with a 5-year international warranty because we stand
              behind our craftsmanship.
            </p>
            <Link href="/products">
              <Button>Explore the Collection</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}
