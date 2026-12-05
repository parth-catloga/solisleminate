'use client';

import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import DashboardTable from '@/components/admin/DashboardTable';

interface DownloadEntry {
    id: string;
    name: string;
    mobile: string;
    email: string;
    catalogName: string;
    created_at: string;
}

export default function DownloadsPage() {
    const [downloads, setDownloads] = useState<DownloadEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchDownloads = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/proxy/catalog-download');

            if (res.status === 401) {
                try {
                    await fetch('/api/auth/logout', { method: 'POST' });
                } catch (e) {
                    console.error('Logout failed', e);
                }
                window.location.href = '/admin/login';
                return;
            }

            const data = await res.json();
            if (data.success) {
                setDownloads(data.data.downloads);
            }
        } catch (error) {
            console.error('Failed to fetch downloads:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDownloads();
    }, []);

    const handleDelete = async (entry: DownloadEntry) => {
        if (!confirm('Are you sure you want to delete this record?')) return;

        try {
            const res = await fetch(`/api/proxy/catalog-download/${entry.id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setDownloads(downloads.filter(d => d.id !== entry.id));
            } else {
                alert('Failed to delete record');
            }
        } catch (error) {
            console.error('Delete error', error);
        }
    };

    const filteredDownloads = downloads.filter(d =>
        (d.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (d.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (d.catalogName?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header / Actions */}
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">

                <h2 className="text-xl font-bold text-gray-800">Downloads</h2>

                <div className="flex flex-1 flex-col gap-4 md:flex-row md:justify-end">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="h-10 w-full rounded-full border border-gray-100 bg-[#F9F9F9] pl-10 pr-4 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32] md:w-64"
                        />
                    </div>
                </div>
            </div>

            {/* Table */}
            <DashboardTable
                title=""
                data={filteredDownloads}
                onDelete={handleDelete}
                // No Edit needed for history
                columns={[
                    {
                        header: 'No.',
                        key: 'id',
                        render: (_, index) => index + 1
                    },
                    { header: 'Name', key: 'name' },
                    { header: 'Number', key: 'mobile', render: (item) => item.mobile || '-' },
                    { header: 'Email', key: 'email' },
                    { header: 'Catalogue Name', key: 'catalogName' }, // Updated key from catalogName to catalog_name
                    { header: 'Action', key: 'action', align: 'right' },
                ]}
            />
        </div>
    );
}
