
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { HolidaysForm } from './components/HolidaysForm';
import { HolidaysAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const HolidaysPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        year: '',
        holidays_list: []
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
            const data = await HolidaysAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const populateForm = (record) => {
        // If it's just from the list, it might not have child table data.
        // So we likely need to fetch the full doc.
        // But for now let's assume if populateForm is called with a full doc (from Sidebar click), we use it.
        // If it comes from list (location.state.editRecord), it only has basic fields.
        // Ideally we should always fetch full doc when editing.
        // Let's rely on handleSidebarClick logic for full fetch, 
        // OR trigger a fetch here if we suspect it's partial.
        // For simplicity, let's just use what we have, but add a fetch if needed.
        // Actually, let's just trigger a fresh fetch by name if we have a name.
        if (record.doctype) { // It's a full doc
             setFormData({
                year: record.year || '',
                holidays_list: record.holidays_list || []
            });
            setCurrentEditName(record.name);
        } else if (record.name) {
             // Fetch full doc
             HolidaysAPI.get(call, record.name).then(fullDoc => {
                setFormData({
                    year: fullDoc.year || '',
                    holidays_list: fullDoc.holidays_list || []
                });
                setCurrentEditName(fullDoc.name);
             });
        }
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await HolidaysAPI.get(call, item.name);
        setFormData({
            year: fullDoc.year || '',
            holidays_list: fullDoc.holidays_list || []
        });
        setCurrentEditName(fullDoc.name);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await HolidaysAPI.save(call, payload);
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
            await HolidaysAPI.delete(call, currentEditName);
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
            holidays_list: []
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
                <Breadcrumbs items={['Holidays', 'Administration', 'Holidays']} />
                <TabBar 
                    tabs={['Holidays']}
                    activeTab="Holidays"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Holidays" 
                        items={records} 
                        nameField="name" 
                        // Using 'name' (ID) or 'year' as label since 'name1' might not exist
                        // Let's use 'year' + 'name' combined or just Year
                        renderItem={(r) => <span>{r.year} <span className="text-xs text-gray-400">({r.name})</span></span>}
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/holidays-list')}
                        onAddNew={handleNew}
                    />

                    <HolidaysForm 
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

export default HolidaysPage;
