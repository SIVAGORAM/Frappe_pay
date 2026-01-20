
import React, { useEffect, useState } from 'react';
import { AppLayout } from '../../../components/layout/AppLayout';
import { useFrappe } from '../../../hooks/useFrappe';
import { LoanTypesAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

const LoanTypesList = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await LoanTypesAPI.getList(call);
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
                    <h1 className="text-2xl font-bold">Loan Types</h1>
                    <button 
                        onClick={() => navigate('/loan-types', { state: { createNew: true } })}
                        className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
                    >
                        <Plus size={16} /> New Loan Type
                    </button>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-gray-600">Name</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Description</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Max Amount</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Percentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <tr 
                                    key={r.name} 
                                    onClick={() => navigate('/loan-types', { state: { editRecord: r } })}
                                    className="border-b hover:bg-gray-50 cursor-pointer"
                                >
                                    <td className="p-4 font-medium">{r.name1}</td>
                                    <td className="p-4 text-gray-600">{r.description}</td>
                                    <td className="p-4 text-gray-600">{r.maxamount}</td>
                                    <td className="p-4 text-gray-600">{r.percentage}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
};

export default LoanTypesList;
