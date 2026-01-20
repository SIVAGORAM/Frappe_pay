import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { SetupForm } from './SetupForm';
import { SetupAPI } from './api';
import { useFrappe } from '../../hooks/useFrappe';

const SetupPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    
    // Form State
    const [formData, setFormData] = useState({
        name1: '', description: '', active_: 'Yes', process_type: 'Auto',
        t1_code: '', cost_category: '', cost_center: '', group: ''
    });
    const [currentEditName, setCurrentEditName] = useState(null); 

    const location = useLocation();

    useEffect(() => {
        if (location.state?.editRecord) {
            // Populate form from state
            const r = location.state.editRecord;
            setFormData({
                name1: r.name1 || '',
                description: r.description || '',
                active_: r.active_ || 'Yes',
                process_type: r.process_type || 'Auto',
                t1_code: r.t1_code || '',
                cost_category: r.cost_category || '',
                cost_center: r.cost_center || '',
                group: r.group || ''
            });
            setCurrentEditName(r.name);
        } else if (location.state?.createNew) {
            handleNew();
        }
        fetchRecords();
    }, [location.state]);

    const fetchRecords = async () => {
        try {
            const data = await SetupAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleSidebarClick = async (item) => {
        // TEMPLATE MODE: Fetch full details, populate, but CLEAR specific fields
        const fullDoc = await SetupAPI.get(call, item.name);
        
        setFormData({
            name1: fullDoc.name1 || '',
            description: fullDoc.description || '',
            active_: fullDoc.active_ || 'Yes',
            process_type: fullDoc.process_type || 'Auto',
            group: fullDoc.group || '',
            // CLEARED FIELDS (Template Logic)
            t1_code: '',
            cost_category: '',
            cost_center: ''
        });
        setCurrentEditName(null); // Treating as NEW record template
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await SetupAPI.save(call, payload);
            alert('Saved successfully!');
            fetchRecords();
            if (!currentEditName) handleNew(); // Reset if new
        } catch (e) {
            alert('Error saving: ' + e);
        }
    };

    const handleDelete = async () => {
        if (!currentEditName) return;
        if (!confirm('Are you sure?')) return;
        
        try {
            await SetupAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            name1: '', description: '', active_: 'Yes', process_type: 'Auto',
            t1_code: '', cost_category: '', cost_center: '', group: ''
        });
        setCurrentEditName(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <AppLayout>
            <div className="flex flex-col h-full w-full bg-gray-50/50">
                {/* Page Container - Centered with margins */}
                <div className="flex-1 flex flex-col h-full max-w-[1920px] mx-auto w-full p-4 md:p-6 overflow-hidden">
                    
                    {/* Top Section */}
                    <div className="mb-4 space-y-4">
                        <Breadcrumbs items={['Company', 'Administration', 'Locations']} />
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                            <TabBar 
                                tabs={['Company', 'Stores', 'Branch', 'User Role', 'Users', 'User Permissions', 'Preferences', 'Transaction Prefereces', 'Transaction Month Locks', 'Email Engine', 'Header Footers', 'Import']}
                                activeTab="Company"
                            />
                        </div>
                    </div>

                    {/* Main Content Card - Floating/Centered */}
                    <div className="flex flex-1 overflow-hidden bg-white rounded-lg border border-gray-200 shadow-sm relative">
                        <Sidebar 
                            title="Location" 
                            items={records} 
                            onItemClick={handleSidebarClick} 
                            selectedItem={null} 
                            onViewAll={() => navigate('/setup-list')}
                            onAddNew={handleNew}
                        />

                        <SetupForm 
                            formData={formData}
                            onChange={handleInputChange}
                            onSave={handleSave}
                            onNew={handleNew}
                            onDelete={handleDelete}
                            isNewRecord={!currentEditName}
                            groupOptions={[...new Set(records.map(r => r.group).filter(Boolean))].sort()}
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default SetupPage;
