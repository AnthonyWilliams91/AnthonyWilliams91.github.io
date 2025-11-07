'use client';

import React, { useState } from 'react';
import { FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import Button from '@/components/ui/Button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Have questions about our watches? We're here to help.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

                {status === 'success' && (
                  <div className="mb-6 p-4 bg-forest-50 border border-forest-200 rounded-md">
                    <p className="text-forest-800 font-medium">
                      Thank you for your message! We'll get back to you within 24 hours.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input-field"
                    >
                      <option value="">Select a subject</option>
                      <option value="pre-order">Pre-Order Questions</option>
                      <option value="product">Product Information</option>
                      <option value="warranty">Warranty & Service</option>
                      <option value="shipping">Shipping & Delivery</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="input-field"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full"
                  >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Email */}
              <div className="bg-slate-50 p-6 rounded-lg">
                <div className="flex items-start">
                  <FiMail className="w-6 h-6 text-forest-700 mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Email Us</h3>
                    <p className="text-slate-600 mb-2">
                      For general inquiries and support
                    </p>
                    <a
                      href="mailto:contact@mountwestwatch.com"
                      className="text-forest-700 hover:text-forest-800 font-medium"
                    >
                      contact@mountwestwatch.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-slate-50 p-6 rounded-lg">
                <div className="flex items-start">
                  <FiMapPin className="w-6 h-6 text-forest-700 mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Location</h3>
                    <p className="text-slate-600">
                      Denver, Colorado
                      <br />
                      United States
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-slate-50 p-6 rounded-lg">
                <div className="flex items-start">
                  <FiClock className="w-6 h-6 text-forest-700 mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Response Time</h3>
                    <p className="text-slate-600">
                      We respond to all inquiries within 24 hours during business days.
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQ Note */}
              <div className="bg-forest-900 text-white p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Pre-Order Info</h3>
                <p className="text-forest-100 mb-4 text-sm">
                  All watches are currently available for pre-order with expected
                  shipping in March 2026. Orders are processed in the order received.
                </p>
                <p className="text-forest-100 text-sm">
                  Payment is processed at time of order. You may cancel your pre-order
                  anytime before shipping for a full refund.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                When will my watch ship?
              </h3>
              <p className="text-slate-600">
                All current orders are expected to ship in March 2026. We'll send you
                regular updates on your order status and notify you as soon as your
                watch ships.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                What payment methods do you accept?
              </h3>
              <p className="text-slate-600">
                We accept all major credit cards (Visa, Mastercard, Amex), PayPal,
                Apple Pay, Shop Pay, and Klarna for flexible payment options.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Do you offer international shipping?
              </h3>
              <p className="text-slate-600">
                Yes! We ship worldwide. International shipping costs and delivery times
                vary by location and will be calculated at checkout.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                What is your warranty policy?
              </h3>
              <p className="text-slate-600">
                Every Mount West watch comes with a 5-year international warranty
                covering manufacturing defects and movement issues. Normal wear and
                tear, battery changes (if applicable), and damage from accidents are
                not covered.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Can I return or exchange my watch?
              </h3>
              <p className="text-slate-600">
                Yes. We offer a 30-day return policy from the date of delivery. Watches
                must be in unworn condition with all original packaging. Contact us to
                initiate a return.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
