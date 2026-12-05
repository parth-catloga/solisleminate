'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import {
    LayoutGrid,
    Package,
    BookOpen,
    Download,
    FileText,
    Users,
    Settings,
    LogOut,
    Layers,
} from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', icon: LayoutGrid, href: '/admin/dashboard' },
    { name: 'Products', icon: Package, href: '/admin/products' },
    { name: 'Catalogues', icon: BookOpen, href: '/admin/catalogues' },
    { name: 'Categories', icon: Layers, href: '/admin/categories' },
    { name: 'Downloads', icon: Download, href: '/admin/downloads' },
    { name: 'Blogs', icon: FileText, href: '/admin/blogs' },
    { name: 'Community', icon: Users, href: '/admin/community' },
    { name: 'Setting', icon: Settings, href: '/admin/settings' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            const res = await fetch('/api/auth/logout', { method: 'POST' });
            if (res.ok) {
                router.push('/admin/login');
            }
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 border-r border-gray-100 bg-[#F9F9F9] px-6 py-8">
            <div className="mb-12 flex items-center gap-2">
                <Image
                    src="/images/logo.webp"
                    alt="Solis Laminates"
                    width={100}
                    height={32}
                    className="h-8 w-auto"
                />
            </div>

            <div className="flex h-[calc(100vh-160px)] flex-col justify-between">
                <nav className="space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive
                                    ? 'bg-transparent text-[#4A3B32]'
                                    : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                <Icon size={20} className={isActive ? 'text-[#4A3B32]' : 'text-gray-400'} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-gray-100 pt-6">
                    <button
                        onClick={handleLogout}
                        className="mb-6 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 transition-colors hover:text-red-500"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>

                    <div className="flex items-center gap-3">
                        {/* Placeholder Avatar */}
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4A3B32] text-white">
                            <span className="text-sm font-medium">SA</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-900">Solis Admin</p>
                            <p className="text-xs text-gray-400">@solis_admin</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
