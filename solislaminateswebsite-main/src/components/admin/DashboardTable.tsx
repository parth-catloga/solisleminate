'use client';

import React, { ReactNode } from 'react';
import { Pencil, Trash2, ArrowRight } from 'lucide-react';

interface Column<T> {
    header: string;
    key: keyof T | 'action';
    render?: (item: T, index: number) => ReactNode;
    align?: 'left' | 'center' | 'right';
}

interface DashboardTableProps<T> {
    title: string;
    columns: Column<T>[];
    data: T[];
    onViewMore?: () => void;
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
}

export default function DashboardTable<T extends { id: string | number }>({
    title,
    columns,
    data,
    onViewMore,
    onEdit,
    onDelete,
}: DashboardTableProps<T>) {
    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm">
            {title && <h3 className="mb-6 text-lg font-semibold text-gray-900">{title}</h3>}

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#F9F9F9]">
                        <tr>
                            {columns.map((col, index) => (
                                <th
                                    key={index}
                                    className={`px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500 ${col.align === 'center'
                                        ? 'text-center'
                                        : col.align === 'right'
                                            ? 'text-right'
                                            : 'text-left'
                                        } ${index === 0 ? 'rounded-l-lg' : ''} ${index === columns.length - 1 ? 'rounded-r-lg' : ''
                                        }`}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {data.map((item, itemIndex) => (
                            <tr key={item.id} className="group hover:bg-gray-50/50">
                                {columns.map((col, colIndex) => (
                                    <td
                                        key={colIndex}
                                        className={`whitespace-nowrap px-6 py-4 text-sm text-gray-700 ${col.align === 'center'
                                            ? 'text-center'
                                            : col.align === 'right'
                                                ? 'text-right'
                                                : 'text-left'
                                            }`}
                                    >
                                        {col.key === 'action' ? (
                                            <div className="flex items-center justify-end gap-3 text-gray-400">
                                                <button
                                                    onClick={() => onEdit && onEdit(item)}
                                                    className="hover:text-[#4A3B32]"
                                                    title="Edit"
                                                >
                                                    <Pencil size={16} />
                                                </button>
                                                <button
                                                    onClick={() => onDelete && onDelete(item)}
                                                    className="hover:text-red-500"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        ) : col.render ? (
                                            col.render(item, itemIndex)
                                        ) : (
                                            (item[col.key] as ReactNode)
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {onViewMore && (
                <div className="mt-6">
                    <button
                        onClick={onViewMore}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5D4E44] py-3 text-sm font-medium text-white transition-colors hover:bg-[#4A3B32]"
                    >
                        View More <ArrowRight size={16} />
                    </button>
                </div>
            )}
        </div>
    );
}
