'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/CartContext';
import Button from '@/components/ui/Button';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="section-padding bg-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <FiShoppingBag className="w-24 h-24 text-slate-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-slate-600 mb-8">
            Start your journey with a Mount West timepiece today.
          </p>
          <Link href="/products">
            <Button>Explore Collection</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-4xl font-bold">Shopping Cart</h1>
        </div>
      </section>

      {/* Cart Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item) => (
                <div
                  key={item.watch.id}
                  className="flex gap-6 bg-white border border-slate-200 rounded-lg p-6"
                >
                  {/* Image */}
                  <Link
                    href={`/products/${item.watch.id}`}
                    className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100"
                  >
                    <Image
                      src={item.watch.images.main}
                      alt={item.watch.name}
                      fill
                      className="object-cover"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-grow">
                    <div className="flex justify-between mb-2">
                      <div>
                        <Link
                          href={`/products/${item.watch.id}`}
                          className="font-semibold text-lg hover:text-forest-700"
                        >
                          {item.watch.name}
                        </Link>
                        <p className="text-sm text-slate-600">
                          {item.watch.collection}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.watch.id)}
                        className="text-slate-400 hover:text-red-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {item.watch.preOrder && (
                      <p className="text-sm text-copper-700 mb-3">
                        Pre-order • Ships {item.watch.shippingDate}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() =>
                            updateQuantity(item.watch.id, item.quantity - 1)
                          }
                          className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-100 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <FiMinus className="w-4 h-4" />
                        </button>
                        <span className="text-lg font-medium w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.watch.id, item.quantity + 1)
                          }
                          className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-100 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <FiPlus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">
                          ${(item.watch.price * item.quantity).toLocaleString()}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-sm text-slate-500">
                            ${item.watch.price.toLocaleString()} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-slate-50 rounded-lg p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span className="text-forest-700 font-medium">FREE</span>
                  </div>
                  <div className="border-t border-slate-300 pt-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span>${totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button className="w-full mb-4">
                    Proceed to Checkout
                  </Button>
                </Link>

                <Link href="/products">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>

                <div className="mt-6 p-4 bg-white rounded-lg border border-slate-200">
                  <h3 className="font-semibold mb-2">Pre-Order Benefits</h3>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>✓ Free worldwide shipping</li>
                    <li>✓ 5-year warranty included</li>
                    <li>✓ Premium presentation box</li>
                    <li>✓ Cancel anytime before shipping</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
