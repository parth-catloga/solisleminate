'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import BlogEditor from '@/components/admin/BlogEditor';

export default function CreateBlogPage() {
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (data: { title: string; slug: string; excerpt: string; content: string; coverImage: string }) => {
        setSubmitting(true);
        try {
            const payload = {
                title: data.title,
                slug: data.slug,
                excerpt: data.excerpt,
                content: data.content,
                coverImageUrl: data.coverImage,
                author: 'Admin'
            };

            const res = await fetch('/api/proxy/blogs', {
                method: 'POST',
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
                alert(result.message || 'Failed to create blog');
            }
        } catch (error) {
            alert('An error occurred while creating the blog');
            console.error(error);
        } finally {
            setSubmitting(false);
        }
    };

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
                pageTitle="Create New Blog"
                onSubmit={handleSubmit}
                isSubmitting={submitting}
            />
        </div>
    );
}
