
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { DeductionsForm } from './components/DeductionsForm';
import { DeductionsAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const DeductionsPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        name1: '',
        description: '',
        is_fixed_deduction: 'No',
        active: 'Yes'
    });
    const [currentEditName, setCurrentEditName] = useState(null); 

    useEffect(() => {
        if (location.state?.editRecord) {
            populateForm(location.state.editRecord);
        } else if (location.state?.createNew) {
            handleNew();
        }
        fetchRecords();
    }, [location.state]);

    const fetchRecords = async () => {
        try {
            const data = await DeductionsAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const populateForm = (record) => {
        setFormData({
            name1: record.name1 || '',
            description: record.description || '',
            is_fixed_deduction: record.is_fixed_deduction || 'No',
            active: record.active || 'Yes'
        });
        setCurrentEditName(record.name);
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await DeductionsAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await DeductionsAPI.save(call, payload);
            alert('Saved successfully!');
            fetchRecords();
            if (!currentEditName) handleNew(); 
        } catch (e) {
            alert('Error saving: ' + e);
        }
    };

    const handleDelete = async () => {
        if (!currentEditName) return;
        if (!confirm('Are you sure?')) return;
        
        try {
            await DeductionsAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            name1: '',
            description: '',
            is_fixed_deduction: 'No',
            active: 'Yes'
        });
        setCurrentEditName(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <AppLayout>
            <div className="flex flex-col h-full w-full">
                {/* Top Section */}
                <Breadcrumbs items={['Deductions', 'Configuration', 'Deductions']} />
                <TabBar 
                    tabs={['Deductions']}
                    activeTab="Deductions"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Deductions" 
                        items={records} 
                        nameField="name1" 
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/deductions-list')}
                        onAddNew={handleNew}
                    />

                    <DeductionsForm 
                        formData={formData}
                        onChange={handleInputChange}
                        onSave={handleSave}
                        onNew={handleNew}
                        onDelete={handleDelete}
                        isNewRecord={!currentEditName}
                    />
                </div>
            </div>
        </AppLayout>
    );
};

export default DeductionsPage;
