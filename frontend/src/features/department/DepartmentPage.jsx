
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { DepartmentForm } from './components/DepartmentForm';
import { DepartmentAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const DepartmentPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        name1: '', 
        description: '', 
        parent_department: '', 
        active: 'Yes',
        loc_t0_code: '',
        dept_t1_code: '',
        dept_t2_code: ''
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
            const data = await DepartmentAPI.getList(call);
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
            parent_department: record.parent_department || '',
            active: record.active || 'Yes',
            loc_t0_code: record.loc_t0_code || '',
            dept_t1_code: record.dept_t1_code || '',
            dept_t2_code: record.dept_t2_code || ''
        });
        setCurrentEditName(record.name);
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await DepartmentAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await DepartmentAPI.save(call, payload);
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
            await DepartmentAPI.delete(call, currentEditName);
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
            parent_department: '', 
            active: 'Yes',
            loc_t0_code: '',
            dept_t1_code: '',
            dept_t2_code: ''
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
                <Breadcrumbs items={['Department', 'Administration', 'Department']} />
                {/* Reusing TabBar from Company for now, or could be simplified */}
                <TabBar 
                    tabs={['Department']}
                    activeTab="Department"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Department" 
                        items={records} 
                        nameField="name1" // Display name1 as the item label
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/department-list')}
                        onAddNew={handleNew}
                    />

                    <DepartmentForm 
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

export default DepartmentPage;
