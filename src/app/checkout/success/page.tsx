import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { FiCheckCircle, FiMail, FiPackage } from 'react-icons/fi';

export default function CheckoutSuccessPage() {
  return (
    <div className="section-padding bg-white">
      <div className="container-custom max-w-3xl mx-auto text-center">
        {/* Success Icon */}
        <div className="mb-8">
          <FiCheckCircle className="w-24 h-24 text-forest-700 mx-auto" />
        </div>

        {/* Success Message */}
        <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-xl text-slate-600 mb-8">
          Thank you for pre-ordering your Mount West timepiece
        </p>

        {/* Order Number (Demo) */}
        <div className="bg-slate-50 rounded-lg p-6 mb-8 inline-block">
          <p className="text-sm text-slate-600 mb-1">Order Number</p>
          <p className="text-2xl font-bold text-slate-900">MW-{Math.floor(Math.random() * 10000)}</p>
        </div>

        {/* Next Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 border border-slate-200 rounded-lg">
            <FiMail className="w-8 h-8 text-forest-700 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Check Your Email</h3>
            <p className="text-sm text-slate-600">
              Order confirmation and receipt sent to your email
            </p>
          </div>

          <div className="p-6 border border-slate-200 rounded-lg">
            <FiPackage className="w-8 h-8 text-forest-700 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Track Your Order</h3>
            <p className="text-sm text-slate-600">
              We'll send updates as your watch is prepared
            </p>
          </div>

          <div className="p-6 border border-slate-200 rounded-lg">
            <div className="w-8 h-8 mx-auto mb-3 text-forest-700 text-3xl">📦</div>
            <h3 className="font-semibold mb-2">Expected Delivery</h3>
            <p className="text-sm text-slate-600">
              Your watch ships in March 2026
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-forest-900 text-white rounded-lg p-8 mb-8 text-left">
          <h2 className="text-2xl font-bold mb-4 text-center">What Happens Next?</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="text-copper-400 font-bold mr-3">1.</span>
              <div>
                <p className="font-semibold mb-1">Confirmation Email</p>
                <p className="text-forest-100 text-sm">
                  You'll receive a detailed order confirmation with your order number
                  and receipt within the next few minutes.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-copper-400 font-bold mr-3">2.</span>
              <div>
                <p className="font-semibold mb-1">Production Updates</p>
                <p className="text-forest-100 text-sm">
                  We'll keep you informed about your watch's production status with
                  regular email updates throughout the process.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-copper-400 font-bold mr-3">3.</span>
              <div>
                <p className="font-semibold mb-1">Shipping Notification</p>
                <p className="text-forest-100 text-sm">
                  When your watch ships in March 2026, you'll receive tracking
                  information to follow your package's journey.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-copper-400 font-bold mr-3">4.</span>
              <div>
                <p className="font-semibold mb-1">Welcome to the Summit Club</p>
                <p className="text-forest-100 text-sm">
                  As a Mount West owner, you'll receive exclusive access to new
                  releases, care guides, and our community of adventurers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products">
            <Button variant="outline">Browse More Watches</Button>
          </Link>
          <Link href="/">
            <Button>Return to Home</Button>
          </Link>
        </div>

        {/* Contact */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-slate-600">
            Questions about your order?{' '}
            <Link href="/contact" className="text-forest-700 hover:text-forest-800 font-medium">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
