import React from 'react';
import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { MapPin } from 'lucide-react';

export default async function AddressesPage() {
  const user = await requireAuth();

  const addresses = await prisma.address.findMany({
    where: { userId: user.id },
  });

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#F5F0E8]/10">
        <h1 className="font-serif text-3xl text-[#F5F0E8] font-light uppercase tracking-wider">SAVED ADDRESSES</h1>
        <p className="text-xs text-[#F5F0E8]/60 font-light mt-1">Manage your primary shipping destinations.</p>
      </div>

      {addresses.length === 0 ? (
        <div className="glass-panel p-12 text-center text-xs text-[#F5F0E8]/60 font-light">
          No saved addresses found. Addresses will be automatically saved upon checkout.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((addr) => (
            <div key={addr.id} className="glass-panel p-6 border border-[#C8A96B]/20 space-y-3">
              <div className="flex items-center justify-between text-[#C8A96B]">
                <MapPin className="w-5 h-5" />
                {addr.isDefault && (
                  <span className="text-[9px] uppercase tracking-widest bg-[#C8A96B]/15 px-2 py-0.5 border border-[#C8A96B]/30">
                    Default Address
                  </span>
                )}
              </div>
              <p className="text-xs text-[#F5F0E8] font-medium">{addr.street}</p>
              <p className="text-xs text-[#F5F0E8]/70 font-light">
                {addr.city}, {addr.state} {addr.postalCode}
              </p>
              <p className="text-xs text-[#F5F0E8]/70 font-light">{addr.country}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
