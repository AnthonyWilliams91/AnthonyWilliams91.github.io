import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { watches } from '@/data/watches';
import ProductCard from '@/components/product/ProductCard';
import Newsletter from '@/components/ui/Newsletter';
import Button from '@/components/ui/Button';

export default function Home() {
  // Get first 4 watches for preview
  const featuredWatches = watches.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt="Mountain landscape"
            fill
            className="object-cover opacity-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center text-white container-custom">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Crafted for the Summit
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-slate-200 max-w-2xl mx-auto">
            Swiss precision meets American adventure. Engineered for elevation,
            refined for every journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button className="bg-copper-600 hover:bg-copper-700">
                Explore Collection
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                Our Story
              </Button>
            </Link>
          </div>
          <p className="mt-8 text-sm text-slate-300">
            Pre-orders available now • Shipping March 2026
          </p>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              The Collection
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Four distinctive timepieces, each engineered with Swiss Sellita SW200
              movements and tested in the harshest mountain conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredWatches.map((watch) => (
              <ProductCard key={watch.id} watch={watch} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button variant="outline">View All Watches</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Swiss Movement</h3>
              <p className="text-slate-600">
                Every watch features the renowned Sellita SW200-1 automatic movement,
                offering precision and reliability.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">5-Year Warranty</h3>
              <p className="text-slate-600">
                We stand behind our craftsmanship with an international 5-year warranty
                on every timepiece.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Altitude Tested</h3>
              <p className="text-slate-600">
                Rigorously tested in Rocky Mountain conditions to ensure performance
                in extreme environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Teaser */}
      <section className="section-padding bg-forest-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Where Precision Meets Adventure
              </h2>
              <p className="text-forest-100 mb-6 text-lg">
                Mount West was born from a simple belief: your watch should be as
                reliable at 14,000 feet as it is in a boardroom. We combine Swiss
                horological excellence with American design philosophy to create
                timepieces that perform when it matters most.
              </p>
              <p className="text-forest-100 mb-8 text-lg">
                Each watch is a testament to meticulous engineering, premium
                materials, and a commitment to accessible luxury. This is horology
                for the modern adventurer.
              </p>
              <Link href="/about">
                <Button className="bg-copper-600 hover:bg-copper-700">
                  Read Our Story
                </Button>
              </Link>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
                alt="Mountain adventure"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}
