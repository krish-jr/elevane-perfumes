import React from 'react';
import AccountSidebar from '@/components/account/AccountSidebar';

export const metadata = {
  title: 'My Account — ÉLÉVANE Paris',
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pt-28 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-10">
        <AccountSidebar />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
