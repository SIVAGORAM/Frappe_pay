
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { BenefitsForm } from './components/BenefitsForm';
import { BenefitsAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const BenefitsPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        year: '',
        month: '',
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
            const data = await BenefitsAPI.getList(call);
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
                year: record.year || '',
                month: record.month || '',
                items: record.items || []
            });
            setCurrentEditName(record.name);
        } else if (record.name) {
             // Fetch full doc
             BenefitsAPI.get(call, record.name).then(fullDoc => {
                setFormData({
                    year: fullDoc.year || '',
                    month: fullDoc.month || '',
                    items: fullDoc.items || []
                });
                setCurrentEditName(fullDoc.name);
             });
        }
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await BenefitsAPI.get(call, item.name);
        setFormData({
            year: fullDoc.year || '',
            month: fullDoc.month || '',
            items: fullDoc.items || []
        });
        setCurrentEditName(fullDoc.name);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await BenefitsAPI.save(call, payload);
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
            await BenefitsAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            year: '',
            month: '',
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
                <Breadcrumbs items={['Benefits', 'Configuration', 'Benefits']} />
                <TabBar 
                    tabs={['Benefits']}
                    activeTab="Benefits"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Benefits" 
                        items={records} 
                        nameField="name" 
                        renderItem={(r) => <span>{r.month} {r.year}</span>}
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/benefits-list')}
                        onAddNew={handleNew}
                    />

                    <BenefitsForm 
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

export default BenefitsPage;
