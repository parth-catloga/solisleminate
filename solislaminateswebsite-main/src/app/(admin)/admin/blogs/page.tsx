'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import Image from 'next/image';
import DashboardTable from '@/components/admin/DashboardTable';

interface BlogEntry {
    id: string;
    title: string;
    slug: string;
    content: string;
    coverImageUrl?: string;
    created_at: string;
}

export default function BlogsPage() {
    const router = useRouter();
    const [blogs, setBlogs] = useState<BlogEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const res = await fetch('/api/proxy/blogs');
            if (res.status === 401) {
                try {
                    await fetch('/api/auth/logout', { method: 'POST' });
                } catch (e) {
                    console.error('Logout failed', e);
                }
                window.location.href = '/admin/login';
                return;
            }
            const result = await res.json();
            if (result.success) {
                setBlogs(result.data.blogs);
            } else {
                setError(result.message || 'Failed to fetch blogs');
            }
        } catch (err) {
            setError('An error occurred while fetching blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (item: BlogEntry) => {
        if (!confirm('Are you sure you want to delete this blog?')) return;

        try {
            const res = await fetch(`/api/proxy/blogs/${item.id}`, {
                method: 'DELETE',
            });
            const result = await res.json();
            if (result.success) {
                // Refresh list
                fetchBlogs();
            } else {
                alert(result.message || 'Failed to delete blog');
            }
        } catch (error) {
            alert('An error occurred while deleting');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading blogs...</div>;
    if (error) return <div className="p-8 text-center text-red-500">Error: {error}</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#4A3B32]">Blogs</h1>
                <button
                    onClick={() => router.push('/admin/blogs/create')}
                    className="flex items-center gap-2 rounded-lg bg-[#4A3B32] px-4 py-2 text-sm font-medium text-white hover:bg-[#3E3129]"
                >
                    <Plus size={16} />
                    Add Blog
                </button>
            </div>

            <DashboardTable
                title="All Blogs"
                data={blogs}
                columns={[
                    { header: 'No.', key: 'id', align: 'left', render: (_, index) => `#${index + 1}` },
                    {
                        header: 'Image',
                        key: 'coverImageUrl',
                        render: (item: BlogEntry) => (
                            <div className="relative h-12 w-20 overflow-hidden rounded-md bg-gray-200">
                                {item.coverImageUrl ? (
                                    <Image
                                        src={item.coverImageUrl}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-gray-300 text-xs text-gray-500">No Image</div>
                                )}
                            </div>
                        )
                    },
                    { header: 'Title', key: 'title' },
                    { header: 'Slug', key: 'slug', render: (item) => <span className="text-xs text-gray-500">{item.slug}</span> },
                    {
                        header: 'Date',
                        key: 'created_at',
                        render: (item: BlogEntry) => new Date(item.created_at).toLocaleDateString()
                    },
                    { header: 'Actions', key: 'action' }
                ]}
                onEdit={(item) => router.push(`/admin/blogs/${item.id}`)}
                onDelete={handleDelete}
            />
        </div>
    );
}
