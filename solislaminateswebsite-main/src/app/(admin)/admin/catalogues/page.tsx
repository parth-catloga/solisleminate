'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Search, FileText } from 'lucide-react';
import DashboardTable from '@/components/admin/DashboardTable';
import RightSidebar from '@/components/admin/RightSidebar';
import CatalogForm from '@/components/admin/CatalogForm';
import Image from 'next/image';

interface Catalog {
    id: string;
    name: string;
    brochureUrl?: string;
    coverImageUrl?: string;
}

export default function CataloguesPage() {
    const [catalogs, setCatalogs] = useState<Catalog[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Sidebar State
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedCatalog, setSelectedCatalog] = useState<Catalog | undefined>(undefined);
    const [formKey, setFormKey] = useState(0);

    const fetchCatalogs = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/proxy/catalog');
            const data = await res.json();
            if (data.success) {
                setCatalogs(data.data.catalogs);
            }
        } catch (error) {
            console.error('Failed to fetch catalogs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCatalogs();
    }, []);

    const handleAdd = () => {
        setSelectedCatalog(undefined);
        setFormKey(prev => prev + 1);
        setIsSidebarOpen(true);
    };

    const handleEdit = (catalog: Catalog) => {
        setSelectedCatalog(catalog);
        setFormKey(prev => prev + 1);
        setIsSidebarOpen(true);
    };

    const handleDelete = async (catalog: Catalog) => {
        if (!confirm('Are you sure you want to delete this catalog?')) return;

        try {
            const res = await fetch(`/api/proxy/catalog/${catalog.id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setCatalogs(catalogs.filter(c => c.id !== catalog.id));
            } else {
                alert('Failed to delete catalog');
            }
        } catch (error) {
            console.error('Delete error', error);
        }
    };

    const handleSubmit = async (formData: any) => {
        const url = selectedCatalog
            ? `/api/proxy/catalog/${selectedCatalog.id}`
            : '/api/proxy/catalog';

        const method = selectedCatalog ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (data.success) {
            setIsSidebarOpen(false);
            fetchCatalogs(); // Refresh list
        } else {
            alert('Operation failed: ' + (data.message || 'Unknown error'));
        }
    };

    const filteredCatalogs = catalogs.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header / Actions */}
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">

                <h2 className="text-xl font-bold text-gray-800">Catalogues</h2>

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

                    {/* Add Button */}
                    <button
                        onClick={handleAdd}
                        className="flex items-center justify-center gap-2 rounded-full border border-gray-200 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        <Plus size={16} />
                        Add Catalogues
                    </button>
                </div>
            </div>

            {/* Table */}
            <DashboardTable
                title=""
                data={filteredCatalogs}
                onEdit={handleEdit}
                onDelete={handleDelete}
                columns={[
                    {
                        header: 'No.',
                        key: 'id',
                        render: (item) => catalogs.indexOf(item) + 1
                    },
                    {
                        header: 'Image',
                        key: 'coverImageUrl',
                        render: (item) => (
                            <div className="relative h-12 w-8 overflow-hidden rounded bg-gray-100">
                                {item.coverImageUrl ? (
                                    <Image
                                        src={item.coverImageUrl}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">NA</div>
                                )}
                            </div>
                        ),
                    },
                    { header: 'Name', key: 'name' },
                    {
                        header: 'Brochure',
                        key: 'brochureUrl',
                        render: (item) => item.brochureUrl ? (
                            <a
                                href={item.brochureUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-1 text-[#4A3B32] hover:underline"
                            >
                                <FileText size={16} />
                                View
                            </a>
                        ) : '-'
                    },
                    { header: 'Action', key: 'action', align: 'right' },
                ]}
            />

            {/* Right Sidebar Form */}
            <RightSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                title={selectedCatalog ? 'Edit Catalogue' : 'Add New Catalogue'}
            >
                <CatalogForm
                    key={formKey}
                    initialData={selectedCatalog ? {
                        id: selectedCatalog.id,
                        name: selectedCatalog.name,
                        brochureUrl: selectedCatalog.brochureUrl || '',
                        coverImageUrl: selectedCatalog.coverImageUrl || '',
                    } : undefined}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsSidebarOpen(false)}
                />
            </RightSidebar>
        </div>
    );
}
