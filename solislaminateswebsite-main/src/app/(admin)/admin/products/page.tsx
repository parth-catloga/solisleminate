'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Search, ChevronDown } from 'lucide-react';
import DashboardTable from '@/components/admin/DashboardTable';
import RightSidebar from '@/components/admin/RightSidebar';
import ProductForm from '@/components/admin/ProductForm';
import Image from 'next/image';

interface Product {
    id: string;
    ProuctName: string;
    ProductCode: string;
    ProductDescription: string;
    designCode?: string;
    thickness?: string;
    textureAvailibility?: string;
    productSize?: string;
    fullSheetUrl?: string;
    '360ImageUrl'?: string;
    catagoryId: string;
}

interface Category {
    id: string;
    name: string;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Sidebar State
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
    const [formKey, setFormKey] = useState(0);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [prodRes, catRes, catalogRes] = await Promise.all([
                fetch('/api/proxy/products'),
                fetch('/api/proxy/categories'),
                fetch('/api/proxy/catalog')
            ]);

            const prodData = await prodRes.json();
            const catData = await catRes.json();
            const catalogData = await catalogRes.json();

            if (prodData.success) setProducts(prodData.data.products);

            if (catData.success) {
                const rawCategories: any[] = catData.data.categories || [];
                const catalogs: any[] = catalogData.success ? (catalogData.data.catalogs || []) : [];

                // Create a map for quick lookup
                const catalogMap = new Map(catalogs.map(c => [c.id, c.name]));

                // Enhance category names with catalog name
                const enhancedCategories = rawCategories.map(cat => ({
                    ...cat,
                    name: `${cat.name} ${catalogMap.has(cat.CatalogID) ? `/ ${catalogMap.get(cat.CatalogID)}` : ''}`
                }));

                setCategories(enhancedCategories);
            }

        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAdd = () => {
        setSelectedProduct(undefined);
        setFormKey(prev => prev + 1);
        setIsSidebarOpen(true);
    };

    const handleEdit = (product: Product) => {
        setSelectedProduct(product);
        setFormKey(prev => prev + 1);
        setIsSidebarOpen(true);
    };

    const handleDelete = async (product: Product) => {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            const res = await fetch(`/api/proxy/products/${product.id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setProducts(products.filter(p => p.id !== product.id));
            } else {
                alert('Failed to delete product');
            }
        } catch (error) {
            console.error('Delete error', error);
        }
    };

    const handleSubmit = async (formData: any) => {
        const url = selectedProduct
            ? `/api/proxy/products/${selectedProduct.id}`
            : '/api/proxy/products';

        const method = selectedProduct ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (data.success) {
            setIsSidebarOpen(false);
            fetchData(); // Refresh list
        } else {
            alert('Operation failed: ' + (data.message || 'Unknown error'));
        }
    };

    const filteredProducts = products.filter(p =>
        p.ProductCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.ProuctName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header / Actions */}
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">

                <h2 className="text-xl font-bold text-gray-800">Products List</h2>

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

                    {/* Add Product Button */}
                    <button
                        onClick={handleAdd}
                        className="flex items-center justify-center gap-2 rounded-full border border-gray-200 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        <Plus size={16} />
                        Add Product
                    </button>

                    {/* Category Filter */}
                    <button className="flex items-center justify-center gap-2 rounded-full border border-gray-200 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                        Category
                        <ChevronDown size={16} />
                    </button>
                </div>
            </div>

            {/* Table */}
            <DashboardTable
                title=""
                data={filteredProducts}
                onEdit={handleEdit}
                onDelete={handleDelete}
                columns={[
                    {
                        header: 'No.',
                        key: 'id',
                        render: (item) => products.indexOf(item) + 1
                    },
                    {
                        header: 'Image',
                        key: 'fullSheetUrl',
                        render: (item) => (
                            <div className="relative h-12 w-8 overflow-hidden rounded bg-gray-100">
                                {item.fullSheetUrl ? (
                                    <Image
                                        src={item.fullSheetUrl}
                                        alt={item.ProductCode}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">NA</div>
                                )}
                            </div>
                        ),
                    },
                    { header: 'Name', key: 'ProductCode' },
                    {
                        header: 'Description',
                        key: 'ProductDescription',
                        render: (item) => (
                            <span className="line-clamp-1 max-w-xs text-xs text-gray-500" title={item.ProductDescription}>
                                {item.ProductDescription || '-'}
                            </span>
                        )
                    },
                    { header: 'Design Code', key: 'designCode', render: (item) => item.designCode || '-' },
                    { header: 'Thickness', key: 'thickness', render: (item) => item.thickness || '-' },
                    { header: 'Texture', key: 'textureAvailibility', render: (item) => item.textureAvailibility || '-' },
                    { header: 'Size', key: 'productSize', render: (item) => item.productSize || '-' },
                    { header: 'Design Name', key: 'ProuctName', render: (item) => item.ProuctName || '-' },
                    { header: 'Action', key: 'action', align: 'right' },
                ]}
            />

            {/* Right Sidebar Form */}
            <RightSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                title={selectedProduct ? 'Edit Product' : 'Add New Product'}
            >
                <ProductForm
                    key={formKey}
                    initialData={selectedProduct ? {
                        id: selectedProduct.id,
                        ProuctName: selectedProduct.ProuctName || '',
                        ProductCode: selectedProduct.ProductCode || '',
                        ProductDescription: selectedProduct.ProductDescription || '',
                        designCode: selectedProduct.designCode || '',
                        thickness: selectedProduct.thickness || '',
                        textureAvailibility: selectedProduct.textureAvailibility || '',
                        productSize: selectedProduct.productSize || '',
                        catagoryId: selectedProduct.catagoryId || '',
                        fullSheetUrl: selectedProduct.fullSheetUrl || '',
                        '360ImageUrl': selectedProduct['360ImageUrl'] || '',
                    } : undefined}
                    categories={categories}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsSidebarOpen(false)}
                />
            </RightSidebar>
        </div>
    );
}
