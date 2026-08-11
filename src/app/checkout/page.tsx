'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { CreditCard, ShieldCheck, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, tax, shipping, total, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    guestEmail: user?.email || '',
    street: '14 Rue du Faubourg Saint-Honoré',
    city: 'Paris',
    state: 'Île-de-France',
    postalCode: '75008',
    country: 'France',
    cardNumber: '4242 •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '888',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            price: i.price,
            size: i.size,
          })),
          shippingAddress: {
            street: form.street,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
            country: form.country,
          },
          guestEmail: form.guestEmail,
          paymentMethod: 'Credit Card (Stripe Sandbox)',
        }),
      });

      const data = await res.json();
      if (res.ok) {
        clearCart();
        showToast('Order confirmed successfully!');
        router.push(`/order-confirmation?orderId=${data.id}`);
      } else {
        showToast(data.error || 'Failed to process order', 'error');
      }
    } catch {
      showToast('An unexpected error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 text-center px-6 min-h-screen">
        <h1 className="font-serif text-3xl text-[#F5F0E8] mb-4">No items to checkout</h1>
        <button
          onClick={() => router.push('/shop')}
          className="bg-[#C8A96B] text-[#080808] px-6 py-3 text-xs font-semibold uppercase tracking-widest"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
          Secure Encrypted Checkout
        </span>
        <h1 className="font-serif text-4xl text-[#F5F0E8] font-light mt-1">CHECKOUT</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Step Forms */}
        <div className="lg:col-span-2 space-y-8">
          {/* Step Indicators */}
          <div className="flex justify-between items-center glass-panel p-4 text-xs font-medium uppercase tracking-wider border border-[#C8A96B]/20">
            <span className={step >= 1 ? 'text-[#C8A96B]' : 'text-[#F5F0E8]/40'}>1. Contact</span>
            <span className={step >= 2 ? 'text-[#C8A96B]' : 'text-[#F5F0E8]/40'}>2. Shipping</span>
            <span className={step >= 3 ? 'text-[#C8A96B]' : 'text-[#F5F0E8]/40'}>3. Payment</span>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-8">
            {/* Step 1: Contact */}
            <div className="glass-panel p-8 space-y-6 border border-[#C8A96B]/20">
              <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider flex items-center justify-between">
                <span>1. Contact Information</span>
                {step > 1 && <CheckCircle2 className="w-5 h-5 text-[#C8A96B]" />}
              </h3>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Email Address</label>
                <input
                  type="email"
                  name="guestEmail"
                  value={form.guestEmail}
                  onChange={handleChange}
                  required
                  placeholder="client@elevane.com"
                  className="w-full input-luxury px-4 py-3 text-xs"
                />
              </div>
            </div>

            {/* Step 2: Address */}
            <div className="glass-panel p-8 space-y-6 border border-[#C8A96B]/20">
              <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider">2. Shipping Address</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Street Address</label>
                  <input
                    type="text"
                    name="street"
                    value={form.street}
                    onChange={handleChange}
                    required
                    className="w-full input-luxury px-4 py-3 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">City</label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">State / Region</label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      required
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={form.postalCode}
                      onChange={handleChange}
                      required
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Country</label>
                    <input
                      type="text"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      required
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className="glass-panel p-8 space-y-6 border border-[#C8A96B]/20">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider">3. Payment Method</h3>
                <div className="flex items-center gap-2 text-xs text-[#C8A96B]">
                  <Lock className="w-4 h-4" />
                  <span>Stripe 256-Bit SSL</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Card Number</label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={handleChange}
                      required
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                    <CreditCard className="absolute right-3 w-5 h-5 text-[#C8A96B]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Expiration</label>
                    <input
                      type="text"
                      name="cardExp"
                      value={form.cardExp}
                      onChange={handleChange}
                      required
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">CVC Security</label>
                    <input
                      type="text"
                      name="cardCvc"
                      value={form.cardCvc}
                      onChange={handleChange}
                      required
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-5 text-xs font-semibold uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-3 shadow-2xl disabled:opacity-50"
            >
              <span>{loading ? 'Processing Order...' : `Place Order — $${total.toFixed(2)}`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Order Summary Panel */}
        <div className="glass-panel p-8 space-y-6 border border-[#C8A96B]/20 h-fit">
          <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider">YOUR FLACONS</h3>

          <div className="space-y-4 max-h-80 overflow-y-auto divide-y divide-[#F5F0E8]/10 pr-2">
            {cart.map((item) => (
              <div key={item.id} className="py-4 flex gap-4 items-center">
                <div className="relative w-16 h-20 bg-[#121212] overflow-hidden shrink-0 border border-[#F5F0E8]/10">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-sm text-[#F5F0E8] truncate">{item.name}</h4>
                  <p className="text-[10px] text-[#F5F0E8]/50">Qty: {item.quantity} • {item.size}</p>
                  <p className="text-xs text-[#C8A96B] font-medium mt-1">${item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs text-[#F5F0E8]/70 border-t border-[#F5F0E8]/10 pt-4 font-light">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Express Insured Shipping</span>
              <span className="text-[#C8A96B]">FREE</span>
            </div>
            <div className="flex justify-between text-base font-serif text-[#F5F0E8] pt-2 border-t border-[#F5F0E8]/10">
              <span>Total</span>
              <span className="text-[#C8A96B]">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
