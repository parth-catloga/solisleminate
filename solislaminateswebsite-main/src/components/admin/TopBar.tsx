'use client';

import React from 'react';
import { Search, Sun, Bell } from 'lucide-react';

export default function TopBar() {
    return (
        <header className="flex items-center justify-between bg-transparent px-8 py-6">
            <h1 className="font-serif text-2xl font-medium text-[#4A3B32]">Dashboard</h1>

            <div className="flex items-center gap-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="h-10 w-64 rounded-full border border-gray-100 bg-white pl-10 pr-4 text-sm text-gray-600 focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                    />
                </div>

                <div className="flex items-center gap-4">
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm text-gray-400 hover:text-gray-600">
                        <Sun size={20} />
                    </button>
                    <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm text-gray-400 hover:text-gray-600">
                        <Bell size={20} />
                        <span className="absolute right-0 top-0 flex h-3 w-3 items-center justify-center rounded-full bg-[#4A3B32] text-[8px] text-white ring-2 ring-white">
                            3
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}
