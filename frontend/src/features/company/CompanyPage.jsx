
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { CompanyForm } from './components/CompanyForm';
import { CompanyAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const CompanyPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        company_name: '', description: '', location: '', address: ''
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
            const data = await CompanyAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const populateForm = (record) => {
        setFormData({
            company_name: record.company_name || '',
            description: record.description || '',
            location: record.location || '',
            address: record.address || ''
        });
        setCurrentEditName(record.name);
    }

    const handleSidebarClick = async (item) => {
        // Fetch full doc if needed, for now using item from list
        // In real app, might want to fetch full doc to get child tables
        const fullDoc = await CompanyAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await CompanyAPI.save(call, payload);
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
            await CompanyAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            company_name: '', description: '', location: '', address: ''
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
                <Breadcrumbs items={['Company', 'Administration', 'Company']} />
                <TabBar 
                    tabs={['Company', 'Stores', 'Branch', 'User Role', 'Users', 'User Permissions', 'Preferences', 'Transaction Prefereces', 'Transaction Month Locks', 'Email Engine', 'Header Footers', 'Import']}
                    activeTab="Company"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Company" 
                        items={records} 
                        nameField="company_name" // Tell Sidebar which field to display
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/company-list')}
                        onAddNew={handleNew}
                    />

                    <CompanyForm 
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

export default CompanyPage;
