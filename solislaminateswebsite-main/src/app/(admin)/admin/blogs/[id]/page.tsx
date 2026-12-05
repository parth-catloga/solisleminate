'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import BlogEditor from '@/components/admin/BlogEditor';

export default function EditBlogPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [initialData, setInitialData] = useState<{ title: string; slug: string; excerpt: string; content: string; coverImage: string } | null>(null);

    useEffect(() => {
        if (id) {
            fetchBlog();
        }
    }, [id]);

    const fetchBlog = async () => {
        try {
            const res = await fetch(`/api/proxy/blogs/id/${id}`);
            if (res.status === 401) {
                try {
                    await fetch('/api/auth/logout', { method: 'POST' });
                } catch (e) {
                    console.error('Logout failed', e);
                }
                window.location.href = '/admin/login';
                return;
            }
            if (res.status === 404) {
                alert('Blog not found');
                router.push('/admin/blogs');
                return;
            }

            const result = await res.json();
            if (result.success) {
                const entry = result.data.blog;
                setInitialData({
                    title: entry.title,
                    slug: entry.slug,
                    excerpt: entry.excerpt,
                    content: entry.content || '',
                    coverImage: entry.coverImageUrl || ''
                });
            } else {
                alert(result.message || 'Failed to fetch blog');
            }
        } catch (error) {
            console.error(error);
            alert('Error fetching blog');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (data: { title: string; slug: string; excerpt: string; content: string; coverImage: string }) => {
        setSubmitting(true);
        try {
            const payload = {
                title: data.title,
                slug: data.slug,
                excerpt: data.excerpt,
                content: data.content,
                coverImageUrl: data.coverImage
            };

            const res = await fetch(`/api/proxy/blogs/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (res.status === 401) {
                window.location.href = '/admin/login';
                return;
            }

            const result = await res.json();
            if (result.success) {
                router.push('/admin/blogs');
            } else {
                alert(result.message || 'Failed to update blog');
            }
        } catch (error) {
            alert('An error occurred while updating the blog');
            console.error(error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading editor...</div>;
    if (!initialData) return <div className="p-8 text-center text-red-500">Blog not found</div>;

    return (
        <div className="space-y-6">
            <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900"
            >
                <ArrowLeft size={16} />
                Back to Blogs
            </button>

            <BlogEditor
                pageTitle="Edit Blog"
                initialData={initialData}
                onSubmit={handleSubmit}
                isSubmitting={submitting}
            />
        </div>
    );
}
