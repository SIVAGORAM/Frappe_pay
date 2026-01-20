
import React, { useEffect, useState } from 'react';
import { AppLayout } from '../../../components/layout/AppLayout';
import { useFrappe } from '../../../hooks/useFrappe';
import { DeductionsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

const DeductionsList = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await DeductionsAPI.getList(call);
                setRecords(data);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [call]);

    return (
        <AppLayout>
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Deductions</h1>
                    <button 
                        onClick={() => navigate('/deductions', { state: { createNew: true } })}
                        className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
                    >
                        <Plus size={16} /> New Deduction
                    </button>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-gray-600">Name</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Description</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Fixed Deduction?</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Active</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <tr 
                                    key={r.name} 
                                    onClick={() => navigate('/deductions', { state: { editRecord: r } })}
                                    className="border-b hover:bg-gray-50 cursor-pointer"
                                >
                                    <td className="p-4">{r.name1}</td>
                                    <td className="p-4">{r.description}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs ${r.is_fixed_deduction === 'Yes' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {r.is_fixed_deduction}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs ${r.active === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {r.active}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
};

export default DeductionsList;
