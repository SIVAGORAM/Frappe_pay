import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { SickSheetForm } from './SickSheetForm';
import { SickSheetAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const SickSheetPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    
    // Form State
    const [formData, setFormData] = useState({
        employee_name: '',
        employee_id: '',
        location: '',
        department: '',
        gender: '',
        status: 'Draft',
        designation: '',
        profile_image: '',
        table_tntr: [], // Child Table: Employee Sick Details
        sick_type: '',
        hospital_name: '',
        submitted_date: ''
    });
    const [currentEditName, setCurrentEditName] = useState(null); 

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            const data = await SickSheetAPI.getList(call);
            setRecords(data || []);
        } catch (e) {
            console.error(e);
            setRecords([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSidebarClick = async (item) => {
        const fullDoc = await SickSheetAPI.get(call, item.name);
        setFormData({
            employee_name: fullDoc.employee_name || '',
            employee_id: fullDoc.employee_id || '',
            location: fullDoc.location || '',
            department: fullDoc.department || '',
            gender: fullDoc.gender || '',
            status: fullDoc.status || 'Draft',
            designation: fullDoc.designation || '',
            profile_image: fullDoc.profile_image || '',
            table_tntr: fullDoc.table_tntr || [],
            sick_type: fullDoc.sick_type || '',
            hospital_name: fullDoc.hospital_name || '',
            submitted_date: fullDoc.submitted_date || ''
        });
        setCurrentEditName(fullDoc.name);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await SickSheetAPI.save(call, payload);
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
            await SickSheetAPI.delete(call, currentEditName);
            alert('Deleted!');
            handleNew();
            fetchRecords();
        } catch (e) {
            alert('Error deleting: ' + e);
        }
    };

    const handleNew = () => {
        setFormData({
            employee_name: '', employee_id: '', location: '', department: '',
            gender: '', status: 'Draft', designation: '',
            profile_image: '', table_tntr: [],
            sick_type: '', hospital_name: '', submitted_date: ''
        });
        setCurrentEditName(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Helper to update child table
    const handleTableChange = (newTableData) => {
        setFormData(prev => ({ ...prev, table_tntr: newTableData }));
    };

    return (
        <AppLayout>
            <div className="flex flex-col h-full w-full bg-gray-50/50">
                {/* 1. Loading Overlay */}
                {loading && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-8 h-8 border-4 border-blue-100 border-t-[#008ec0] rounded-full animate-spin"></div>
                            <span className="text-sm font-medium text-gray-500">Loading Records...</span>
                        </div>
                    </div>
                )}

                 {/* Page Container - Centered */}
                 <div className="flex-1 flex flex-col h-full max-w-[1920px] mx-auto w-full p-4 md:p-6 overflow-hidden">
                    
                    {/* Top Section */}
                    <div className="mb-4 space-y-4">
                        <Breadcrumbs items={['Payroll', 'HR Admin', 'Sick Sheet']} />
                         <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                            <TabBar 
                                tabs={['Sick Sheet', 'Sick Types', 'Documents', 'Notes']}
                                activeTab="Sick Sheet"
                            />
                        </div>
                    </div>

                    {/* Main Content Card */}
                    <div className="flex flex-1 overflow-hidden bg-white rounded-lg border border-gray-200 shadow-sm relative">
                        <Sidebar 
                            title="Records" 
                            items={records} 
                            onItemClick={handleSidebarClick} 
                            selectedItem={records.find(r => r.name === currentEditName)} 
                            onViewAll={() => null} 
                            nameField="employee_name" 
                        />

                        <SickSheetForm 
                            formData={formData}
                            onChange={handleInputChange}
                            onTableChange={handleTableChange}
                            onSave={handleSave}
                            onNew={handleNew}
                            onDelete={handleDelete}
                            isNewRecord={!currentEditName}
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};


export default SickSheetPage;
