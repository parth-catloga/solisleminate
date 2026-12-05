'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';
import { Upload, X } from 'lucide-react';
import Image from 'next/image';

// Dynamic import for Quill to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

interface BlogData {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string;
}

interface BlogEditorProps {
    initialData?: BlogData;
    onSubmit: (data: BlogData) => Promise<void>;
    isSubmitting: boolean;
    pageTitle: string;
}

const modules = {
    toolbar: [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
        ['link', 'image'],
        ['clean']
    ],
};

const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image'
];

export default function BlogEditor({ initialData, onSubmit, isSubmitting, pageTitle }: BlogEditorProps) {
    const [title, setTitle] = useState(initialData?.title || '');
    const [slug, setSlug] = useState(initialData?.slug || '');
    const [excerpt, setExcerpt] = useState(initialData?.excerpt || '');
    const [coverImage, setCoverImage] = useState(initialData?.coverImage || '');
    const [content, setContent] = useState(initialData?.content || '');
    const [uploading, setUploading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit({ title, slug, excerpt, content, coverImage });
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        const formDataPayload = new FormData();
        formDataPayload.append('file', file);

        try {
            const res = await fetch('/api/proxy/entries/upload/cover', {
                method: 'POST',
                body: formDataPayload,
            });
            const data = await res.json();
            if (data.success) {
                setCoverImage(data.data.url);
            } else {
                alert('Upload failed: ' + (data.message || 'Unknown error'));
            }
        } catch (error) {
            console.error('Upload Error:', error);
            alert('Upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="max-w-4xl rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-[#4A3B32]">{pageTitle}</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            // Auto-generate slug if it's empty or matches previous title slug
                            if (!slug || slug === title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')) {
                                setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''));
                            }
                        }}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="Enter blog title"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Slug</label>
                    <input
                        type="text"
                        required
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="my-blog-post-slug"
                    />
                    <p className="mt-1 text-xs text-gray-500">URL-friendly identifier (e.g. quiet-luxury-laminates)</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Excerpt</label>
                    <textarea
                        rows={3}
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="Short description for preview..."
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Cover Image</label>
                    <div className="relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center hover:bg-gray-100">
                        {coverImage ? (
                            <div className="relative">
                                <Image
                                    src={coverImage}
                                    alt="Preview"
                                    width={400}
                                    height={200}
                                    className="h-40 w-auto rounded object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => setCoverImage('')}
                                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Upload className="mb-2 h-8 w-8 text-gray-400" />
                                <div className="text-xs text-gray-500">
                                    <span className="font-semibold text-[#4A3B32]">Upload Cover Image</span>
                                    <br />
                                    <span>Drag and drop or (jpg & png) (Max 5 mb)</span>
                                    <span className="ml-1 underline text-[#4A3B32]">browse</span>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileUpload}
                                    className="absolute inset-0 cursor-pointer opacity-0"
                                />
                            </>
                        )}
                        {uploading && <div className="mt-2 text-xs text-[#4A3B32]">Uploading...</div>}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Content</label>
                    <div className="mt-1 h-[400px]"> {/* Fixed height container for editor */}
                        <ReactQuill
                            theme="snow"
                            value={content}
                            onChange={setContent}
                            modules={modules}
                            formats={formats}
                            className="h-[350px]"
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-lg bg-[#4A3B32] px-6 py-2 text-sm font-medium text-white hover:bg-[#3E3129] disabled:opacity-50"
                    >
                        {isSubmitting ? 'Saving...' : 'Save Blog'}
                    </button>
                </div>
            </form>
        </div>
    );
}
