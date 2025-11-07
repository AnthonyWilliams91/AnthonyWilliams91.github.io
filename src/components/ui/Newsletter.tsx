'use client';

import React, { useState } from 'react';
import Button from './Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <div className="bg-forest-800 text-white">
      <div className="container-custom py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join the Summit Club</h2>
          <p className="text-forest-100 mb-8">
            Be the first to know about new releases, exclusive offers, and watch care tips.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-copper-500"
            />
            <Button
              type="submit"
              disabled={status === 'loading'}
              className="bg-copper-600 hover:bg-copper-700 focus:ring-copper-500 whitespace-nowrap"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </form>

          {status === 'success' && (
            <p className="mt-4 text-forest-100">
              Thanks for subscribing! Check your email for a welcome message.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
