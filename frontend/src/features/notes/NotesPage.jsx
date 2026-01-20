import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { NotesForm } from './components/NotesForm';
import { NotesAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const NotesPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        new_remark: '',
        table_jycs: []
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
            const data = await NotesAPI.getList(call);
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
                new_remark: record.new_remark || '',
                table_jycs: record.table_jycs || []
            });
            setCurrentEditName(record.name);
        } else if (record.name) {
             NotesAPI.get(call, record.name).then(fullDoc => {
                setFormData({
                    new_remark: fullDoc.new_remark || '',
                    table_jycs: fullDoc.table_jycs || []
                });
                setCurrentEditName(fullDoc.name);
             });
        }
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await NotesAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await NotesAPI.save(call, payload, !currentEditName);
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
            await NotesAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            new_remark: '',
            table_jycs: []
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
                <Breadcrumbs items={['Notes', 'Configuration', 'Notes']} />
                <TabBar 
                    tabs={['Notes']}
                    activeTab="Notes"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Notes" 
                        items={records} 
                        nameField="new_remark" 
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/notes-list')}
                        onAddNew={handleNew}
                    />

                    <NotesForm 
                        formData={formData}
                        onChange={handleInputChange}
                        onSave={() => handleSave()}
                        onNew={handleNew}
                        onDelete={handleDelete}
                        isNewRecord={!currentEditName}
                    />
                </div>
            </div>
        </AppLayout>
    );
};

export default NotesPage;
