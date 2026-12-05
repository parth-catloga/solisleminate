'use client';

import React, { useState, useEffect } from 'react';
import { Upload, X, Loader2, FileText } from 'lucide-react';
import Image from 'next/image';

interface CatalogFormData {
    id?: string;
    name: string;
    brochureUrl: string;
    coverImageUrl: string;
}

interface CatalogFormProps {
    initialData?: CatalogFormData;
    onSubmit: (data: CatalogFormData) => Promise<void>;
    onCancel: () => void;
}

export default function CatalogForm({ initialData, onSubmit, onCancel }: CatalogFormProps) {
    const [formData, setFormData] = useState<CatalogFormData>({
        name: '',
        brochureUrl: '',
        coverImageUrl: '',
    });
    const [loading, setLoading] = useState(false);
    const [uploadingCover, setUploadingCover] = useState(false);
    const [uploadingBrochure, setUploadingBrochure] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: '',
                brochureUrl: '',
                coverImageUrl: '',
            });
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'coverImageUrl' | 'brochureUrl') => {
        const file = e.target.files?.[0];
        if (!file) return;

        const isCover = type === 'coverImageUrl';
        const uploadStateSetter = isCover ? setUploadingCover : setUploadingBrochure;
        uploadStateSetter(true);

        const formDataPayload = new FormData();
        formDataPayload.append('file', file);

        // Determine endpoint based on type
        // Note: The backend route prefix for catalog is likely /api/catalog (singular) as per routes file viewing earlier?
        // Let's check `catalogRoutes.ts` path registration in `index.ts`. 
        // Assuming it's `/api/catalog` based on Swagger comments.
        const endpoint = isCover
            ? '/api/proxy/catalog/upload/cover'
            : '/api/proxy/catalog/upload/brochure';

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                body: formDataPayload,
            });

            const data = await res.json();
            if (data.success) {
                setFormData((prev) => ({ ...prev, [type]: data.data.url }));
            } else {
                alert('Upload failed: ' + (data.message || 'Unknown error'));
            }

        } catch (error) {
            console.error('Upload Error:', error);
            alert('Upload failed');
        } finally {
            uploadStateSetter(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                {/* Name */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="Enter Name"
                    />
                </div>

                {/* Brochure Upload */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Brochure</label>
                    <div className="relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center hover:bg-gray-100">
                        {formData.brochureUrl ? (
                            <div className="relative flex items-center justify-center p-2 bg-white rounded shadow-sm">
                                <FileText className="h-8 w-8 text-red-500 mr-2" />
                                <span className="text-sm truncate max-w-[150px]">{formData.brochureUrl.split('/').pop()}</span>
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, brochureUrl: '' }))}
                                    className="ml-2 rounded-full bg-red-100 p-1 text-red-500 hover:bg-red-200"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Upload className="mb-2 h-8 w-8 text-gray-400" />
                                <div className="text-xs text-gray-500">
                                    <span className="font-semibold text-[#4A3B32]">Upload Catalogue</span>
                                    <br />
                                    <span>Drag and drop or (PDF Only) (Max 100 mb)</span>
                                    <span className="ml-1 underline text-[#4A3B32]">browse</span>
                                </div>
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={(e) => handleFileUpload(e, 'brochureUrl')}
                                    className="absolute inset-0 cursor-pointer opacity-0"
                                />
                            </>
                        )}
                        {uploadingBrochure && <div className="mt-2 text-xs text-[#4A3B32]">Uploading...</div>}
                    </div>
                </div>

                {/* Cover Image Upload */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Cover Image</label>
                    <div className="relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center hover:bg-gray-100">
                        {formData.coverImageUrl ? (
                            <div className="relative">
                                <Image
                                    src={formData.coverImageUrl}
                                    alt="Cover Preview"
                                    width={100}
                                    height={100}
                                    className="h-20 w-auto rounded object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, coverImageUrl: '' }))}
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
                                    <span>Drag and drop or (jpg & png) (Max 2 mb)</span>
                                    <span className="ml-1 underline text-[#4A3B32]">browse</span>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileUpload(e, 'coverImageUrl')}
                                    className="absolute inset-0 cursor-pointer opacity-0"
                                />
                            </>
                        )}
                        {uploadingCover && <div className="mt-2 text-xs text-[#4A3B32]">Uploading...</div>}
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-[#4A3B32] py-3 text-sm font-bold text-white transition-colors hover:bg-[#3E3129] disabled:opacity-70"
            >
                {loading ? <Loader2 className="mx-auto animate-spin" /> : 'Submit'}
            </button>
        </form>
    );
}
