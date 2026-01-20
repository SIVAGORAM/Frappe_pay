import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { StatutoryInterestForm } from './components/StatutoryInterestForm';
import { StatutoryInterestAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const StatutoryInterestPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        table: []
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
            const data = await StatutoryInterestAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const populateForm = (record) => {
        if (record.doctype) {
             setFormData({
                table: record.table || []
            });
            setCurrentEditName(record.name);
        } else if (record.name) {
             StatutoryInterestAPI.get(call, record.name).then(fullDoc => {
                setFormData({
                    table: fullDoc.table || []
                });
                setCurrentEditName(fullDoc.name);
             });
        }
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await StatutoryInterestAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await StatutoryInterestAPI.save(call, payload, !currentEditName);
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
            await StatutoryInterestAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            table: []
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
                <Breadcrumbs items={['Statutory Interest', 'Configuration', 'Statutory Interest']} />
                <TabBar 
                    tabs={['Statutory Interest']}
                    activeTab="Statutory Interest"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Statutory Interest" 
                        items={records} 
                        nameField="name" 
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/statutory-interest-list')}
                        onAddNew={handleNew}
                    />

                    <StatutoryInterestForm 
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

export default StatutoryInterestPage;
