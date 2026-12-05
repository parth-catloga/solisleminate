'use client';

import React from 'react';
import Image from 'next/image';
import StatsCard from '@/components/admin/StatsCard';
import DashboardTable from '@/components/admin/DashboardTable';
import { Package, BookOpen, FileText, Download } from 'lucide-react';

export default function AdminDashboardPage() {
    const [stats, setStats] = React.useState({
        products: 0,
        catalogues: 0,
        blogs: 0,
        downloads: 0
    });

    const [recentData, setRecentData] = React.useState({
        products: [],
        catalogues: [],
        blogs: [],
        downloads: []
    });

    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await fetch('/api/proxy/dashboard');

                if (res.status === 401) {
                    // Start logout process to clear cookies
                    try {
                        await fetch('/api/auth/logout', { method: 'POST' });
                    } catch (e) {
                        console.error('Logout failed', e);
                    }
                    // Redirect to login if unauthorized
                    window.location.href = '/admin/login';
                    return;
                }

                const result = await res.json();

                if (result.success) {
                    setStats(result.data.stats);
                    setRecentData({
                        products: result.data.recentData.recentProducts || [],
                        catalogues: result.data.recentData.recentCatalogues || [],
                        blogs: result.data.recentData.recentBlogs || [],
                        downloads: result.data.recentData.recentDownloads || []
                    });
                } else {
                    setError(result.message || 'Failed to load dashboard data');
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
                setError('Failed to connect to server');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const products = recentData.products;
    const catalogues = recentData.catalogues;
    const blogs = recentData.blogs;
    const downloads = recentData.downloads;

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="p-8 text-center text-red-500">Error: {error}</div>;
    }

    return (
        <div className="space-y-8">
            {/* Stats Request */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard title="Products" count={stats.products.toString()} icon={Package} />
                <StatsCard title="Catalogues" count={stats.catalogues.toString()} icon={BookOpen} />
                <StatsCard title="Blogs" count={stats.blogs.toString()} icon={FileText} />
                <StatsCard title="Downloads" count={stats.downloads.toString()} icon={Download} />
            </div>

            {/* Tables Grid 1: Products & Catalogues */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <DashboardTable
                    title="Recent Products"
                    data={products}
                    columns={[
                        { header: 'No.', key: 'id', align: 'left', render: (item: any, index: number) => `#${index + 1}` },
                        {
                            header: 'Image',
                            key: 'image',
                            render: (item: any) => (
                                <div className="relative h-10 w-10 overflow-hidden rounded-md bg-gray-200">
                                    {item.image ? (
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    ) : (
                                        <div className="h-full w-full bg-gray-300"></div>
                                    )}
                                </div>
                            ),
                        },
                        { header: 'Name', key: 'name' },

                    ]}
                />
                <DashboardTable
                    title="Recent Catalogues"
                    data={catalogues}
                    columns={[
                        { header: 'No.', key: 'id', align: 'left', render: (item: any, index: number) => `#${index + 1}` },
                        {
                            header: 'Image',
                            key: 'image',
                            render: (item: any) => (
                                <div className="relative h-10 w-10 overflow-hidden rounded-md bg-gray-200">
                                    {item.image ? (
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    ) : (
                                        <div className="h-full w-full bg-gray-300"></div>
                                    )}
                                </div>
                            ),
                        },
                        { header: 'Name', key: 'name' },

                    ]}
                />
            </div>

            {/* Blogs Table */}
            <div className="w-full">
                <DashboardTable
                    title="Recent Blogs"
                    data={blogs}
                    columns={[
                        { header: 'No.', key: 'id', align: 'left', render: (item: any, index: number) => `#${index + 1}` },
                        {
                            header: 'Image',
                            key: 'image',
                            render: (item: any) => (
                                <div className="relative h-10 w-16 overflow-hidden rounded-md bg-gray-200">
                                    {item.image ? (
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    ) : (
                                        <div className="h-full w-full bg-gray-300"></div>
                                    )}
                                </div>
                            ),
                        },
                        { header: 'Name', key: 'name' },

                    ]}
                />
            </div>

            {/* Downloads Table */}
            <div className="w-full">
                <DashboardTable
                    title="Recent Downloads"
                    data={downloads}
                    columns={[
                        { header: 'No.', key: 'id', align: 'left', render: (item: any, index: number) => `#${index + 1}` },
                        { header: 'Name', key: 'name' },
                        { header: 'Number', key: 'number' },
                        { header: 'Email', key: 'email' },

                    ]}
                />
            </div>
        </div>
    );
}
