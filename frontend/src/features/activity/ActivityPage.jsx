import React, { useState, useEffect } from 'react';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { useFrappe } from '../../hooks/useFrappe';
import { ActivityAPI } from './services/api';
import { useNavigate, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';

const ActivityPage = () => {
    const { call } = useFrappe();
    const navigate = useNavigate();
    const location = useLocation();
    const [records, setRecords] = useState([]);
    const [currentEditName, setCurrentEditName] = useState(null);
    const [formData, setFormData] = useState({
        activity_name: '',
        description: '',
        project_name: '',
        payroll_unit: '',
        unit_rate: '',
        active: 'Yes',
        min_units: 0,
        max_units: 1
    });

    useEffect(() => {
        const fetch = async () => {
            const data = await ActivityAPI.getList(call);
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
            activity_name: '',
            description: '',
            project_name: '',
            payroll_unit: '',
            unit_rate: '',
            active: 'Yes',
            min_units: 0,
            max_units: 1
        });
    };

    const handleSave = async () => {
        if (!formData.activity_name) {
            alert('Activity Name is required');
            return;
        }
        try {
            await ActivityAPI.save(call, formData, !currentEditName);
            const data = await ActivityAPI.getList(call);
            setRecords(data);
            if (!currentEditName) {
                // If it was new, switch to edit mode
                const newRecord = data.find(r => r.activity_name === formData.activity_name); // Assuming name1 matches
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
                await ActivityAPI.delete(call, currentEditName);
                const data = await ActivityAPI.getList(call);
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
                <Breadcrumbs items={['Activity', 'Form']} />
                <div className="flex flex-1 overflow-hidden">
                    <Sidebar 
                        title="Activity" 
                        items={records} 
                        nameField="activity_name" 
                        onItemClick={handleEdit} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onAddNew={handleNew}
                        onViewAll={() => navigate('/activity-list')}
                    />
                    <div className="flex-1 p-8 overflow-y-auto">
                        <div className="bg-white rounded shadow p-6 max-w-2xl mx-auto">
                            <h2 className="text-xl font-bold mb-6 text-gray-800">
                                {currentEditName ? 'Edit Activity' : 'New Activity'}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Activity Name</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.activity_name || ''}
                                        onChange={e => setFormData({...formData, activity_name: e.target.value})}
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
                                    <label className="block text-sm font-medium text-gray-700">Project Name</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.project_name || ''}
                                        onChange={e => setFormData({...formData, project_name: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Payroll Unit</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.payroll_unit || ''}
                                        onChange={e => setFormData({...formData, payroll_unit: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Unit Rate</label>
                                    <input 
                                        type="number" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.unit_rate || ''}
                                        onChange={e => setFormData({...formData, unit_rate: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Min Units</label>
                                    <input 
                                        type="number" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.min_units || 0}
                                        onChange={e => setFormData({...formData, min_units: parseInt(e.target.value)})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Max Units</label>
                                    <input 
                                        type="number" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.max_units || 1}
                                        onChange={e => setFormData({...formData, max_units: parseInt(e.target.value)})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Active</label>
                                    <select
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.active || 'Yes'}
                                        onChange={e => setFormData({...formData, active: e.target.value})}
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

export default ActivityPage;
