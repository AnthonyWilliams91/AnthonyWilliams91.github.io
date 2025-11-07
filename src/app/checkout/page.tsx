'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/CartContext';
import Button from '@/components/ui/Button';
import Image from 'next/image';
import { FiLock, FiCreditCard } from 'react-icons/fi';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    // Shipping
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    // In production, this would integrate with Stripe API
    setTimeout(() => {
      clearCart();
      router.push('/checkout/success');
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="section-padding bg-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">No Items in Cart</h1>
          <p className="text-slate-600 mb-8">
            Add items to your cart before checking out.
          </p>
          <Button onClick={() => router.push('/products')}>
            Explore Collection
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Security Notice */}
              <div className="bg-forest-50 border border-forest-200 rounded-lg p-4 flex items-center">
                <FiLock className="text-forest-700 mr-3 flex-shrink-0" />
                <p className="text-sm text-forest-800">
                  Your payment information is secure and encrypted
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="your@email.com"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      Order confirmation will be sent to this email
                    </p>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="Street address"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          State / Province
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          ZIP / Postal Code
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Country
                        </label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          required
                          className="input-field"
                        >
                          <option>United States</option>
                          <option>Canada</option>
                          <option>United Kingdom</option>
                          <option>Australia</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="For delivery questions"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center">
                    <FiCreditCard className="mr-2" />
                    Payment Method
                  </h2>

                  <div className="space-y-4">
                    <div className="border border-slate-300 rounded-lg p-4">
                      <p className="text-sm text-slate-600 mb-4">
                        In the live version, Stripe will provide secure payment options including:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <div className="px-3 py-2 bg-slate-100 rounded text-sm font-medium">
                          Credit Card
                        </div>
                        <div className="px-3 py-2 bg-slate-100 rounded text-sm font-medium">
                          Apple Pay
                        </div>
                        <div className="px-3 py-2 bg-slate-100 rounded text-sm font-medium">
                          PayPal
                        </div>
                        <div className="px-3 py-2 bg-slate-100 rounded text-sm font-medium">
                          Shop Pay
                        </div>
                        <div className="px-3 py-2 bg-slate-100 rounded text-sm font-medium">
                          Klarna
                        </div>
                      </div>
                    </div>

                    <div className="bg-forest-50 border border-forest-200 rounded-lg p-4">
                      <p className="text-sm text-forest-800">
                        <strong>Demo Mode:</strong> This is a demonstration checkout.
                        No actual payment will be processed. Click "Complete Order" to
                        see the success page.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full text-lg py-4"
                >
                  {isProcessing ? 'Processing...' : `Complete Order - $${totalPrice.toLocaleString()}`}
                </Button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.watch.id} className="flex gap-3">
                      <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden bg-slate-100">
                        <Image
                          src={item.watch.images.main}
                          alt={item.watch.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-grow">
                        <p className="font-medium text-sm">{item.watch.name}</p>
                        <p className="text-xs text-slate-600">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold">
                          ${(item.watch.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-2">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span className="text-forest-700 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Tax</span>
                    <span>Calculated at shipping</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 mt-2">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>${totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-slate-50 rounded-lg text-sm text-slate-600">
                  <p className="font-semibold mb-2">Pre-Order Notice</p>
                  <p>
                    Your card will be charged now to secure your order. Expected
                    shipping: March 2026. Cancel anytime before shipping for a
                    full refund.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
