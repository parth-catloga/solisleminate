import React from 'react';

import Sidebar from '@/components/admin/Sidebar';
import TopBar from '@/components/admin/TopBar';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#F9F9F9]">
            <Sidebar />
            {/* flex-1 + min-w-0 (not w-full): fill the space next to the 256px sidebar
                without overflowing, so wide tables scroll inside their card, not the page */}
            <div className="ml-64 flex min-w-0 flex-1 flex-col">
                <TopBar />
                <main className="flex-1 px-8 pb-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
