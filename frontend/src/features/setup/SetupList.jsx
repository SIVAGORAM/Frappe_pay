
import React, { useEffect, useState } from 'react';
import { AppLayout } from '../../components/layout/AppLayout';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { useNavigate } from 'react-router-dom';
import { SetupAPI } from './api';
import { useFrappe } from '../../hooks/useFrappe';
import { Trash, Plus, ArrowLeft } from 'lucide-react';

const SetupList = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await SetupAPI.getList(call);
                setRecords(data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [call]);

    return (
        <AppLayout>
            <div className="flex flex-col h-full w-full" style={{ backgroundColor: '#ffffff' }}>
                <Breadcrumbs items={['Company', 'Administration', 'Locations', 'All Locations']} />
                
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-700">All Locations</h2>
                        <div className="flex gap-2">
                             <button 
                                onClick={() => navigate('/setup', { state: { createNew: true } })} 
                                className="bg-[#008EC0] text-white hover:bg-[#007aaa] px-3 py-1 rounded text-xs flex items-center gap-1 font-bold"
                            >
                                <Plus size={14} /> New Location
                            </button>
                            <button 
                                onClick={() => navigate('/setup')} 
                                className="bg-gray-100 hover:bg-gray-200 border px-3 py-1 rounded text-xs flex items-center gap-1"
                            >
                                <ArrowLeft size={14} /> Back to Setup
                            </button>
                        </div>
                    </div>

                    <div className="border rounded shadow-sm overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
                        <table className="min-w-full divide-y divide-gray-200 text-xs" style={{ backgroundColor: '#ffffff' }}>
                            <thead className="bg-gray-50" style={{ backgroundColor: '#f9fafb' }}>
                                <tr>
                                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Active</th>
                                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Process Type</th>
                                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Group</th>
                                    <th className="px-6 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200" style={{ backgroundColor: '#ffffff' }}>
                                {loading ? (
                                    <tr><td colSpan="6" className="p-4 text-center">Loading...</td></tr>
                                ) : records.length === 0 ? (
                                    <tr><td colSpan="6" className="p-4 text-center">No records found</td></tr>
                                ) : (
                                    records.map((record) => (
                                        <tr 
                                            key={record.name} 
                                            className="hover:bg-gray-50 cursor-pointer transition-colors"
                                            onClick={() => navigate('/setup', { state: { editRecord: record } })}
                                            style={{ backgroundColor: '#ffffff' }}
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap font-medium text-[#008EC0]">{record.name1 || record.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">{record.description}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">{record.active_}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">{record.process_type}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">{record.group}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if(confirm('Delete ' + (record.name1 || record.name) + '?')) {
                                                            SetupAPI.delete(call, record.name).then(() => {
                                                                setRecords(prev => prev.filter(r => r.name !== record.name));
                                                            });
                                                        }
                                                    }}
                                                    className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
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

export default SetupList;
