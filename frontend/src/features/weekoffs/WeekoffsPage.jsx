
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { WeekoffsForm } from './components/WeekoffsForm';
import { WeekoffsAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const WeekoffsPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        weekoff: 'Sunday',
        day: 'Day'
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
            const data = await WeekoffsAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const populateForm = (record) => {
        setFormData({
            weekoff: record.weekoff || 'Sunday',
            day: record.day || 'Day'
        });
        setCurrentEditName(record.name);
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await WeekoffsAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await WeekoffsAPI.save(call, payload);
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
            await WeekoffsAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            weekoff: 'Sunday',
            day: 'Day'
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
                <Breadcrumbs items={['Weekoffs', 'Configuration', 'Weekoffs']} />
                <TabBar 
                    tabs={['Weekoffs']}
                    activeTab="Weekoffs"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Weekoffs" 
                        items={records} 
                        nameField="weekoff"
                        renderItem={(r) => <span>{r.weekoff} <span className="text-xs text-gray-400">({r.day})</span></span>}
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/weekoffs-list')}
                        onAddNew={handleNew}
                    />

                    <WeekoffsForm 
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

export default WeekoffsPage;
