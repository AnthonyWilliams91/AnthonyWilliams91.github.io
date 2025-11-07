'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getWatchById } from '@/data/watches';
import { useCart } from '@/lib/CartContext';
import Button from '@/components/ui/Button';
import { FiCheck, FiPackage, FiShield, FiTruck } from 'react-icons/fi';

export default function ProductDetailPage() {
  const params = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const watch = getWatchById(params.id as string);

  if (!watch) {
    return (
      <div className="container-custom section-padding text-center">
        <h1 className="text-3xl font-bold mb-4">Watch Not Found</h1>
        <Link href="/products">
          <Button>Back to Collection</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(watch);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div>
      {/* Product Detail Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div>
              {/* Main Image */}
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-slate-100">
                <Image
                  src={watch.images.gallery[selectedImage]}
                  alt={watch.name}
                  fill
                  className="object-cover"
                />
                {watch.preOrder && (
                  <div className="absolute top-4 left-4 bg-copper-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Pre-Order
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-3 gap-4">
                {watch.images.gallery.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square rounded-lg overflow-hidden ${
                      selectedImage === index
                        ? 'ring-2 ring-forest-700'
                        : 'ring-1 ring-slate-200'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${watch.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <p className="text-sm text-slate-600 mb-2">{watch.collection}</p>
              <h1 className="text-4xl font-bold text-slate-900 mb-4">
                {watch.name}
              </h1>
              <p className="text-3xl font-bold text-slate-900 mb-6">
                ${watch.price.toLocaleString()}
              </p>

              <p className="text-lg text-slate-600 mb-6">
                {watch.longDescription}
              </p>

              {/* Add to Cart */}
              <div className="mb-8">
                <Button
                  onClick={handleAddToCart}
                  className="w-full mb-4 bg-forest-700 hover:bg-forest-800"
                >
                  {addedToCart ? (
                    <>
                      <FiCheck className="inline mr-2" />
                      Added to Cart!
                    </>
                  ) : (
                    'Pre-Order Now'
                  )}
                </Button>
                {watch.preOrder && (
                  <p className="text-center text-sm text-copper-700 font-medium">
                    <FiTruck className="inline mr-1" />
                    Expected Shipping: {watch.shippingDate}
                  </p>
                )}
              </div>

              {/* Features */}
              <div className="border-t border-slate-200 pt-6 mb-6">
                <h3 className="font-semibold text-lg mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {watch.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <FiCheck className="text-forest-700 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-slate-50 rounded-lg">
                  <FiShield className="w-6 h-6 mx-auto mb-2 text-forest-700" />
                  <p className="text-xs text-slate-600">5-Year Warranty</p>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-lg">
                  <FiTruck className="w-6 h-6 mx-auto mb-2 text-forest-700" />
                  <p className="text-xs text-slate-600">Free Shipping</p>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-lg">
                  <FiPackage className="w-6 h-6 mx-auto mb-2 text-forest-700" />
                  <p className="text-xs text-slate-600">Premium Box</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Technical Specifications
            </h2>

            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(watch.specifications).map(([key, value]) => (
                  <div key={key} className="border-b border-slate-200 pb-4">
                    <dt className="font-semibold text-slate-900 mb-1 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </dt>
                    <dd className="text-slate-600">{value}</dd>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-forest-900 text-white p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">About the Sellita SW200</h3>
              <p className="text-forest-100 mb-4">
                The Swiss Sellita SW200-1 is a workhorse automatic movement known for
                its reliability and accuracy. Based on the legendary ETA 2824-2 design,
                it offers 26 jewels, 28,800 vibrations per hour, and a 38-hour power
                reserve.
              </p>
              <p className="text-forest-100">
                This movement is used by numerous respected watch brands worldwide and
                represents the perfect balance of performance, serviceability, and value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Collection */}
      <section className="py-12 bg-white">
        <div className="container-custom text-center">
          <Link href="/products">
            <Button variant="outline">
              View Full Collection
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
