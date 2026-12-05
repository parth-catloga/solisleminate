'use client';

import React, { useEffect, useState } from 'react';
import { Plus, X, Pencil, Trash2 } from 'lucide-react';
import DashboardTable from '@/components/admin/DashboardTable';

interface Category {
    id: string;
    name: string;
    CatalogID: string;
    created_at: string;
}

interface Catalogue {
    id: string;
    name: string;
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [catalogues, setCatalogues] = useState<Catalogue[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        CatalogID: '',
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [catsRes, logsRes] = await Promise.all([
                fetch('/api/proxy/categories'),
                fetch('/api/proxy/catalog')
            ]);

            if (catsRes.status === 401 || logsRes.status === 401) {
                try {
                    await fetch('/api/auth/logout', { method: 'POST' });
                } catch (e) {
                    console.error('Logout failed', e);
                }
                window.location.href = '/admin/login';
                return;
            }

            const catsData = await catsRes.json();
            const logsData = await logsRes.json();

            if (catsData.success) {
                setCategories(catsData.data.categories);
            }
            if (logsData.success) {
                setCatalogues(logsData.data.catalogs);
            }
        } catch (error) {
            console.error('Failed to fetch data', error);
            alert('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (category?: Category) => {
        if (category) {
            setEditingCategory(category);
            setFormData({
                name: category.name,
                CatalogID: category.CatalogID,
            });
        } else {
            setEditingCategory(null);
            setFormData({
                name: '',
                CatalogID: '',
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCategory(null);
        setFormData({ name: '', CatalogID: '' });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const url = editingCategory
                ? `/api/proxy/categories/${editingCategory.id}`
                : '/api/proxy/categories';

            const method = editingCategory ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.status === 401) {
                window.location.href = '/admin/login';
                return;
            }

            const result = await res.json();
            if (result.success) {
                // Refresh list
                const catsRes = await fetch('/api/proxy/categories');
                const catsData = await catsRes.json();
                if (catsData.success) {
                    setCategories(catsData.data.categories);
                }
                handleCloseModal();
            } else {
                alert(result.message || 'Operation failed');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (category: Category) => {
        if (!confirm('Are you sure you want to delete this category?')) return;

        try {
            const res = await fetch(`/api/proxy/categories/${category.id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setCategories(categories.filter(c => c.id !== category.id));
            } else {
                alert('Failed to delete category');
            }
        } catch (error) {
            console.error('Delete error', error);
        }
    };

    // Helper to get catalogue name
    const getCatalogueName = (id: string) => {
        const cat = catalogues.find(c => c.id === id);
        return cat ? cat.name : id;
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading categories...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#4A3B32]">Categories</h1>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 rounded-lg bg-[#4A3B32] px-4 py-2 text-sm font-medium text-white hover:bg-[#3E3129]"
                >
                    <Plus size={16} />
                    Add Category
                </button>
            </div>

            <DashboardTable
                title="All Categories"
                data={categories}
                columns={[
                    { header: 'No.', key: 'id', align: 'left', render: (_, index) => `#${index + 1}` },
                    { header: 'Name', key: 'name' },
                    {
                        header: 'Catalogue',
                        key: 'CatalogID',
                        render: (item) => getCatalogueName(item.CatalogID)
                    },
                    { header: 'Actions', key: 'action' }
                ]}
                onEdit={handleOpenModal}
                onDelete={handleDelete}
            />

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-gray-900">
                                {editingCategory ? 'Edit Category' : 'Add Category'}
                            </h3>
                            <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Catalogue</label>
                                <select
                                    required
                                    value={formData.CatalogID}
                                    onChange={(e) => setFormData({ ...formData, CatalogID: e.target.value })}
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                                >
                                    <option value="">Select a Catalogue</option>
                                    {catalogues.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="mr-3 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="rounded-lg bg-[#4A3B32] px-4 py-2 text-sm font-medium text-white hover:bg-[#3E3129] disabled:opacity-50"
                                >
                                    {submitting ? 'Saving...' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
