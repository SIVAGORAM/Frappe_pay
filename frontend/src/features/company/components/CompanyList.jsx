
import React, { useEffect, useState } from 'react';
import { AppLayout } from '../../../components/layout/AppLayout';
import { Breadcrumbs } from '../../../components/shared/Breadcrumbs';
import { useNavigate } from 'react-router-dom';
import { CompanyAPI } from '../services/api';
import { useFrappe } from '../../../hooks/useFrappe';
import { Trash, Plus, ArrowLeft } from 'lucide-react';
import { Button } from '../../../components/ui/Button/Button';

const CompanyList = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await CompanyAPI.getList(call);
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
                <Breadcrumbs items={['Company', 'Administration', 'Company Lists']} />
                
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-700">Company List</h2>
                        <div className="flex gap-2">
                            <Button 
                                onClick={() => navigate('/company', { state: { createNew: true } })} 
                                variant="primary"
                                icon={Plus}
                            >
                                New Company
                            </Button>
                            <Button 
                                onClick={() => navigate('/company')} 
                                variant="secondary"
                                icon={ArrowLeft}
                            >
                                Back to Form
                            </Button>
                        </div>
                    </div>

                    <div className="table-container">
                        <table className="table">
                            <thead className="table-thead">
                                <tr>
                                    <th className="table-th">Company Name</th>
                                    <th className="table-th">Location</th>
                                    <th className="table-th">Address</th>
                                    <th className="table-th">Description</th>
                                    <th className="table-th text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {loading ? (
                                    <tr><td colSpan="5" className="p-4 text-center">Loading...</td></tr>
                                ) : records.length === 0 ? (
                                    <tr><td colSpan="5" className="p-4 text-center">No records found</td></tr>
                                ) : (
                                    records.map((record) => (
                                        <tr 
                                            key={record.name} 
                                            className="table-row"
                                            onClick={() => navigate('/company', { state: { editRecord: record } })}
                                        >
                                            <td className="table-td-link">{record.company_name}</td>
                                            <td className="table-td">{record.location}</td>
                                            <td className="table-td truncate max-w-[200px]">{record.address}</td>
                                            <td className="table-td truncate max-w-[200px]">{record.description}</td>
                                            <td className="table-td text-right">
                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if(confirm('Delete ' + record.company_name + '?')) {
                                                            CompanyAPI.delete(call, record.name).then(() => {
                                                                setRecords(prev => prev.filter(r => r.name !== record.name));
                                                            });
                                                        }
                                                    }}
                                                    className="btn btn-danger btn-sm p-1 px-2"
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

export default CompanyList;
