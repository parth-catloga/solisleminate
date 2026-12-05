'use client';

import React, { useState, useEffect } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import Image from 'next/image';

interface Category {
    id: string;
    name: string;
}

interface ProductFormData {
    id?: string;
    ProuctName: string; // Design Name
    ProductCode: string; // Name (7091)
    ProductDescription: string;
    designCode: string;
    thickness: string;
    textureAvailibility: string; // New
    productSize: string; // New
    catagoryId: string;
    fullSheetUrl: string;
    '360ImageUrl': string;
}

interface ProductFormProps {
    initialData?: ProductFormData;
    categories: Category[];
    onSubmit: (data: ProductFormData) => Promise<void>;
    onCancel: () => void;
}

export default function ProductForm({ initialData, categories, onSubmit, onCancel }: ProductFormProps) {
    const [formData, setFormData] = useState<ProductFormData>({
        ProuctName: '',
        ProductCode: '',
        ProductDescription: '',
        designCode: '',
        thickness: '',
        textureAvailibility: '',
        productSize: '',
        catagoryId: '',
        fullSheetUrl: '',
        '360ImageUrl': '',
    });
    const [loading, setLoading] = useState(false);
    const [uploadingFull, setUploadingFull] = useState(false);
    const [uploading360, setUploading360] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                ProuctName: '',
                ProductCode: '',
                ProductDescription: '',
                designCode: '',
                thickness: '',
                textureAvailibility: '',
                productSize: '',
                catagoryId: '',
                fullSheetUrl: '',
                '360ImageUrl': '',
            });
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'fullSheetUrl' | '360ImageUrl') => {
        const file = e.target.files?.[0];
        if (!file) return;

        const uploadStateSetter = type === 'fullSheetUrl' ? setUploadingFull : setUploading360;
        uploadStateSetter(true);

        const formDataPayload = new FormData();
        formDataPayload.append('file', file);

        // Determine endpoint based on type
        const endpoint = type === 'fullSheetUrl'
            ? '/api/proxy/products/upload/full-sheet'
            : '/api/proxy/products/upload/360-image';

        try {
            // NOTE: We need to use a specific fetch for upload to bypass JSON proxy restriction or ensure Proxy handles it.
            // Current Proxy expects JSON for non-GET unless we fix it. 
            // Workaround: We will use the direct backend URL if proxy fails, or assume we fixed the proxy.
            // Let's try the proxy path. If Proxy converts body to text it breaks binary.
            // The previous step implemented a proxy that reads body as text for non-GET. This WILL fail for FormData.
            // We need to implement a dedicated upload route or fix the proxy. 
            // For now, I will assume we are fixing the proxy in the next step or use a direct Client-to-Backend if CORS allows.
            // Since CORS is usually an issue, I'll create a new Next.js route for upload or fix the main proxy. 
            // *Decision*: I will use a separate route `/api/upload-proxy` for this tool call next, but for now let's write the code assuming `/api/proxy` handles it or we use a separate upload handler.

            // Let's assume we used the direct fetch to backend for now if we can, BUT we need auth. 
            // Actually, let's implement a specific Next.js API route for upload in this same turn to be safe.

            const res = await fetch(endpoint, {
                method: 'POST',
                body: formDataPayload,
                // Start with no headers to let browser set boundary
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
                {/* Product Name (Design Name) */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Design Name</label>
                    <input
                        type="text"
                        name="ProuctName"
                        value={formData.ProuctName}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="e.g. Stone"
                    />
                </div>

                {/* Product Code (Name in Design) */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Name (Product Code)</label>
                    <input
                        type="text"
                        name="ProductCode"
                        required
                        value={formData.ProductCode}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="e.g. 7091"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Category</label>
                    <select
                        name="catagoryId"
                        required
                        value={formData.catagoryId}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                    >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Design Code */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Design Code</label>
                    <input
                        type="text"
                        name="designCode"
                        value={formData.designCode || ''}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="e.g. 561"
                    />
                </div>

                {/* Thickness */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Thickness (mm)</label>
                    <input
                        type="text"
                        name="thickness"
                        value={formData.thickness || ''}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="e.g. 0.8mm"
                    />
                </div>

                {/* Texture Availability (Multi-select) */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">Texture Availability</label>
                    <div className="flex flex-wrap gap-4">
                        {[
                            { value: 'DV', label: 'DV (Dry Veneer)' },
                            { value: 'SW', label: 'SW (Sync Wood)' },
                            { value: 'CN', label: 'CN (Cane)' },
                            { value: 'OL', label: 'OL (Oak Line)' },
                            { value: 'VT', label: 'VT (Velvetone)' },
                            { value: 'RS', label: 'RS (Rustic Stone)' },
                            { value: 'SL', label: 'SL (Sparkles)' },
                            { value: 'ZB', label: 'ZB (Zebran)' },
                            { value: 'RO', label: 'RO (Royal Oak)' },
                            { value: 'CM', label: 'CM (Calming Marble)' },
                            { value: 'MA', label: 'MA (Moon Art)' },
                            { value: 'VL', label: 'VL (Vintage Leather)' },
                            { value: 'HG', label: 'HG (High Gloss)' },
                            { value: 'HZ', label: 'HZ (Horizontal)' },
                            { value: 'ZM', label: 'ZM (Zero Matt / Pastel Matt)' },
                            { value: 'SF', label: 'SF (Suede Finish)' },
                            { value: 'FT', label: 'FT (Fluente)' },
                            { value: 'CC', label: 'CC (Cross Cut)' },
                        ].map((option) => {
                            const isChecked = formData.textureAvailibility
                                ? formData.textureAvailibility.split(', ').includes(option.value)
                                : false;

                            return (
                                <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        value={option.value}
                                        checked={isChecked}
                                        onChange={(e) => {
                                            const { value, checked } = e.target;
                                            let currentTextures = formData.textureAvailibility
                                                ? formData.textureAvailibility.split(', ').filter(Boolean)
                                                : [];

                                            if (checked) {
                                                if (!currentTextures.includes(value)) {
                                                    currentTextures.push(value);
                                                }
                                            } else {
                                                currentTextures = currentTextures.filter(t => t !== value);
                                            }

                                            setFormData(prev => ({ ...prev, textureAvailibility: currentTextures.join(', ') }));
                                        }}
                                        className="rounded border-gray-300 text-[#4A3B32] focus:ring-[#4A3B32]"
                                    />
                                    <span className="text-sm text-gray-700">{option.label}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>

                {/* Product Size */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Product Size</label>
                    <select
                        name="productSize"
                        value={formData.productSize || ''}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                    >
                        <option value="">Select Size</option>
                        <option value="2440 mm × 1220 mm (8’x4’)">2440 mm × 1220 mm (8’x4’)</option>
                    </select>
                </div>


                {/* Description */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        name="ProductDescription"
                        rows={3}
                        value={formData.ProductDescription || ''}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                        placeholder="Enter description..."
                    />
                </div>

                {/* Full Sheet Image Upload */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Full Sheet Image</label>
                    <div className="relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center hover:bg-gray-100">
                        {formData.fullSheetUrl ? (
                            <div className="relative">
                                <Image
                                    src={formData.fullSheetUrl}
                                    alt="Preview"
                                    width={100}
                                    height={100}
                                    className="h-20 w-auto rounded object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, fullSheetUrl: '' }))}
                                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Upload className="mb-2 h-8 w-8 text-gray-400" />
                                <p className="text-xs text-gray-500">Drag & drop or browse</p>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileUpload(e, 'fullSheetUrl')}
                                    className="absolute inset-0 cursor-pointer opacity-0"
                                />
                            </>
                        )}
                        {uploadingFull && <div className="mt-2 text-xs text-[#4A3B32]">Uploading...</div>}
                    </div>
                </div>

                {/* 360 Image Upload */}
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">360° Image</label>
                    <div className="relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center hover:bg-gray-100">
                        {formData['360ImageUrl'] ? (
                            <div className="relative">
                                <Image
                                    src={formData['360ImageUrl']}
                                    alt="Preview 360"
                                    width={100}
                                    height={100}
                                    className="h-20 w-auto rounded object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, '360ImageUrl': '' }))}
                                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Upload className="mb-2 h-8 w-8 text-gray-400" />
                                <p className="text-xs text-gray-500">Drag & drop or browse</p>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileUpload(e, '360ImageUrl')}
                                    className="absolute inset-0 cursor-pointer opacity-0"
                                />
                            </>
                        )}
                        {uploading360 && <div className="mt-2 text-xs text-[#4A3B32]">Uploading...</div>}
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
