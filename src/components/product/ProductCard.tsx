import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Watch } from '@/types';

interface ProductCardProps {
  watch: Watch;
}

export default function ProductCard({ watch }: ProductCardProps) {
  return (
    <Link href={`/products/${watch.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <Image
            src={watch.images.main}
            alt={watch.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {watch.preOrder && (
            <div className="absolute top-4 left-4 bg-copper-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              Pre-Order
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-sm text-slate-600 mb-1">{watch.collection}</p>
          <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-forest-700 transition-colors">
            {watch.name}
          </h3>
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">
            {watch.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-slate-900">
              ${watch.price.toLocaleString()}
            </span>
            {watch.preOrder && (
              <span className="text-sm text-copper-700 font-medium">
                Ships {watch.shippingDate}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
