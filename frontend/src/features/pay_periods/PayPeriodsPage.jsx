import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { PayPeriodsForm } from './components/PayPeriodsForm';
import { PayPeriodsAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const PayPeriodsPage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        year: '',
        payroll_type: 'Monthly',
        monthly: []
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
            const data = await PayPeriodsAPI.getList(call);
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
                year: record.year || '',
                payroll_type: record.payroll_type || 'Monthly',
                monthly: record.monthly || []
            });
            setCurrentEditName(record.name);
        } else if (record.name) {
             PayPeriodsAPI.get(call, record.name).then(fullDoc => {
                setFormData({
                    year: fullDoc.year || '',
                    payroll_type: fullDoc.payroll_type || 'Monthly',
                    monthly: fullDoc.monthly || []
                });
                setCurrentEditName(fullDoc.name);
             });
        }
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await PayPeriodsAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) {
                payload.name = currentEditName;
            } else {
                payload.name = `${formData.year}-${formData.payroll_type}`;
            }
            
            await PayPeriodsAPI.save(call, payload, !currentEditName);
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
            await PayPeriodsAPI.delete(call, currentEditName);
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
            payroll_type: 'Monthly',
            monthly: []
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
                <Breadcrumbs items={['Pay Periods', 'Configuration', 'Pay Periods']} />
                <TabBar 
                    tabs={['Pay Periods']}
                    activeTab="Pay Periods"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Pay Periods" 
                        items={records} 
                        nameField="name" 
                        renderItem={(item) => <div>{item.year} - {item.payroll_type}</div>}
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/pay-periods-list')}
                        onAddNew={handleNew}
                    />

                    <PayPeriodsForm 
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

export default PayPeriodsPage;
