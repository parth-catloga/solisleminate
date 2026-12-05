'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    count: string | number;
    icon: LucideIcon;
}

export default function StatsCard({ title, count, icon: Icon }: StatsCardProps) {
    return (
        <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <h3 className="mt-2 text-3xl font-bold text-gray-900">{count}</h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F1EF] text-[#4A3B32]">
                <Icon size={24} />
            </div>
        </div>
    );
}
