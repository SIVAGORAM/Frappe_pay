import React, { useState, useEffect } from 'react';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { useFrappe } from '../../hooks/useFrappe';
import { PayrollUnitsAPI } from './services/api';
import { useNavigate, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';

const PayrollUnitsPage = () => {
    const { call } = useFrappe();
    const navigate = useNavigate();
    const location = useLocation();
    const [records, setRecords] = useState([]);
    const [currentEditName, setCurrentEditName] = useState(null);
    const [formData, setFormData] = useState({
        name1: '',
        description: '',
        major_unit: '',
        minor_unit: '',
        value: '',
        is_visible: 'Yes'
    });

    useEffect(() => {
        const fetch = async () => {
            const data = await PayrollUnitsAPI.getList(call);
            setRecords(data);
            
            if (location.state?.editRecord) {
                handleEdit(location.state.editRecord);
            } else if (location.state?.createNew) {
                handleNew();
            }
        };
        fetch();
    }, [call, location.state]);

    const handleEdit = (record) => {
        setCurrentEditName(record.name);
        setFormData(record);
    };

    const handleNew = () => {
        setCurrentEditName(null);
        setFormData({
            name1: '',
            description: '',
            major_unit: '',
            minor_unit: '',
            value: '',
            is_visible: 'Yes'
        });
    };

    const handleSave = async () => {
        if (!formData.name1) {
            alert('Name is required');
            return;
        }
        try {
            await PayrollUnitsAPI.save(call, formData, !currentEditName);
            const data = await PayrollUnitsAPI.getList(call);
            setRecords(data);
            if (!currentEditName) {
                const newRecord = data.find(r => r.name1 === formData.name1);
                if (newRecord) setCurrentEditName(newRecord.name);
            }
            alert('Saved successfully');
        } catch (e) {
            console.error(e);
            alert('Error saving');
        }
    };

    const handleDelete = async () => {
        if (!currentEditName) return;
        if (confirm('Delete this record?')) {
            try {
                await PayrollUnitsAPI.delete(call, currentEditName);
                const data = await PayrollUnitsAPI.getList(call);
                setRecords(data);
                handleNew();
            } catch (e) {
                console.error(e);
                alert('Error deleting');
            }
        }
    };

    return (
        <AppLayout>
            <div className="flex flex-col h-full w-full bg-gray-50">
                <Breadcrumbs items={['Payroll Units', 'Form']} />
                <div className="flex flex-1 overflow-hidden">
                    <Sidebar 
                        title="Payroll Units" 
                        items={records} 
                        nameField="name1" 
                        onItemClick={handleEdit} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onAddNew={handleNew}
                        onViewAll={() => navigate('/payroll-units-list')}
                    />
                    <div className="flex-1 p-8 overflow-y-auto">
                        <div className="bg-white rounded shadow p-6 max-w-2xl mx-auto">
                            <h2 className="text-xl font-bold mb-6 text-gray-800">
                                {currentEditName ? 'Edit' : 'New'} Payroll Unit
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Name</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.name1 || ''}
                                        onChange={e => setFormData({...formData, name1: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Description</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.description || ''}
                                        onChange={e => setFormData({...formData, description: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Major Unit</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.major_unit || ''}
                                        onChange={e => setFormData({...formData, major_unit: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Minor Unit</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.minor_unit || ''}
                                        onChange={e => setFormData({...formData, minor_unit: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Value</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.value || ''}
                                        onChange={e => setFormData({...formData, value: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Is Visible</label>
                                    <select
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.is_visible || 'Yes'}
                                        onChange={e => setFormData({...formData, is_visible: e.target.value})}
                                    >
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-6">
                                {currentEditName && (
                                    <button 
                                        onClick={handleDelete}
                                        className="px-4 py-2 bg-red-50 text-red-600 rounded hover:bg-red-100"
                                    >
                                        Delete
                                    </button>
                                )}
                                <button 
                                    onClick={handleSave}
                                    className="px-4 py-2 bg-[#008EC0] text-white rounded hover:bg-[#007aaa]"
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default PayrollUnitsPage;
