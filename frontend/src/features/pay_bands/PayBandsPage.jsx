
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { PayBandsForm } from './components/PayBandsForm';
import { PayBandsAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const PayBandsPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        name1: '',
        description: '',
        year: '',
        month: '',
        currency: 'TZS',
        items: []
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
            const data = await PayBandsAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const populateForm = (record) => {
        if (record.doctype) { // It's a full doc
             setFormData({
                name1: record.name1 || '',
                description: record.description || '',
                year: record.year || '',
                month: record.month || '',
                currency: record.currency || 'TZS',
                items: record.items || []
            });
            setCurrentEditName(record.name);
        } else if (record.name) {
             // Fetch full doc
             PayBandsAPI.get(call, record.name).then(fullDoc => {
                setFormData({
                    name1: fullDoc.name1 || '',
                    description: fullDoc.description || '',
                    year: fullDoc.year || '',
                    month: fullDoc.month || '',
                    currency: fullDoc.currency || 'TZS',
                    items: fullDoc.items || []
                });
                setCurrentEditName(fullDoc.name);
             });
        }
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await PayBandsAPI.get(call, item.name);
        setFormData({
            name1: fullDoc.name1 || '',
            description: fullDoc.description || '',
            year: fullDoc.year || '',
            month: fullDoc.month || '',
            currency: fullDoc.currency || 'TZS',
            items: fullDoc.items || []
        });
        setCurrentEditName(fullDoc.name);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await PayBandsAPI.save(call, payload);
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
            await PayBandsAPI.delete(call, currentEditName);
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
            year: '',
            month: '',
            currency: 'TZS',
            items: []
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
                <Breadcrumbs items={['Pay Bands', 'Configuration', 'Pay Bands']} />
                <TabBar 
                    tabs={['Pay Bands']}
                    activeTab="Pay Bands"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Pay Bands" 
                        items={records} 
                        nameField="name1" 
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/pay-bands-list')}
                        onAddNew={handleNew}
                    />

                    <PayBandsForm 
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

export default PayBandsPage;
