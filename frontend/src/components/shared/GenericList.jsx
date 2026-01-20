import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../layout/AppLayout';
import { Breadcrumbs } from './Breadcrumbs';
import { useFrappe } from '../../hooks/useFrappe';
import { Plus, ArrowLeft, Trash } from 'lucide-react';

export const GenericList = ({ title, api, columns, basePath, breadcrumbs = [] }) => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetch = async () => {
             try {
                const data = await api.getList(call);
                setRecords(data);
             } catch (e) {
                 console.error(e);
             } finally {
                 setLoading(false);
             }
        };
        fetch();
    }, [call, api]);

    const handleDelete = async (e, recordName) => {
        e.stopPropagation();
        if (confirm(`Delete ${recordName}?`)) {
            try {
                await api.delete(call, recordName);
                setRecords(prev => prev.filter(r => r.name !== recordName));
            } catch (err) {
                alert('Error deleting: ' + err);
            }
        }
    };

    return (
        <AppLayout>
             <div className="flex flex-col h-full w-full bg-white">
                <Breadcrumbs items={breadcrumbs.length > 0 ? breadcrumbs : [title, 'List']} />

                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-800">{title} List</h1>
                        <div className="flex gap-2">
                             <button 
                                onClick={() => navigate(basePath, { state: { createNew: true } })}
                                className="flex items-center gap-2 bg-[#008EC0] text-white px-4 py-2 rounded hover:bg-[#007aaa] text-sm font-bold"
                             >
                                <Plus size={16} /> New {title}
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow border overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    {columns.map((col, idx) => (
                                        <th key={idx} className="p-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            {col.header}
                                        </th>
                                    ))}
                                    <th className="p-4 text-xs font-semibold text-gray-600 uppercase tracking-wider text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan={columns.length + 1} className="p-4 text-center text-gray-500">Loading...</td></tr>
                                ) : records.length === 0 ? (
                                    <tr><td colSpan={columns.length + 1} className="p-4 text-center text-gray-500">No records found</td></tr>
                                ) : (
                                    records.map(record => (
                                        <tr 
                                            key={record.name}
                                            onClick={() => navigate(basePath, { state: { editRecord: record } })}
                                            className="border-b hover:bg-gray-50 cursor-pointer transition-colors"
                                        >
                                            {columns.map((col, idx) => (
                                                <td key={idx} className="p-4 text-sm text-gray-700">
                                                    {col.render ? col.render(record) : record[col.key]}
                                                </td>
                                            ))}
                                            <td className="p-4 text-right">
                                                <button 
                                                    onClick={(e) => handleDelete(e, record.name)}
                                                    className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50"
                                                >
                                                    <Trash size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
             </div>
        </AppLayout>
    );
};
