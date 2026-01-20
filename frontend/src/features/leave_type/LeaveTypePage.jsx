
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { TabBar } from '../../components/shared/TabBar';
import { LeaveTypeForm } from './components/LeaveTypeForm';
import { LeaveTypeAPI } from './services/api';
import { useFrappe } from '../../hooks/useFrappe';

const LeaveTypePage = () => {
    const { call } = useFrappe();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Form State
    const [formData, setFormData] = useState({
        name1: '', 
        description: '', 
        leave_type: 'UserDefined',
        color_code: '#000000',
        paid_leave: 'Yes',
        gender: 'Both',
        specified_time: 0,
        unspecified_time: 0,
        specified_task: 0,
        auto_monthly_accrual: 'No',
        leave_cyclemonth: '',
        first_leave_cycle_start_date: 'DOJ or Next Date Of Previous LC\'s End Date',
        is_carry_forward: 'No',
        allows_negative: 'No',
        leave_advance: 'No',
        leave_allowance: 'Yes',
        leave_allowance_amount: '40000',
        sunday: 0, monday: 0, tuesday: 0, wednesday: 0, thursday: 0, friday: 0, saturday: 0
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
            const data = await LeaveTypeAPI.getList(call);
            setRecords(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const populateForm = (record) => {
        setFormData({
            ...record
        });
        setCurrentEditName(record.name);
    }

    const handleSidebarClick = async (item) => {
        const fullDoc = await LeaveTypeAPI.get(call, item.name);
        populateForm(fullDoc);
    };

    const handleSave = async () => {
        try {
            const payload = { ...formData };
            if (currentEditName) payload.name = currentEditName;
            
            await LeaveTypeAPI.save(call, payload);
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
            await LeaveTypeAPI.delete(call, currentEditName);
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
            leave_type: 'UserDefined',
            color_code: '#000000',
            paid_leave: 'Yes',
            gender: 'Both',
            specified_time: 0,
            unspecified_time: 0,
            specified_task: 0,
            auto_monthly_accrual: 'No',
            leave_cyclemonth: '',
            first_leave_cycle_start_date: 'DOJ or Next Date Of Previous LC\'s End Date',
            is_carry_forward: 'No',
            allows_negative: 'No',
            leave_advance: 'No',
            leave_allowance: 'Yes',
            leave_allowance_amount: '40000',
            sunday: 0, monday: 0, tuesday: 0, wednesday: 0, thursday: 0, friday: 0, saturday: 0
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
                <Breadcrumbs items={['Leave Type', 'Administration', 'Leave Type']} />
                <TabBar 
                    tabs={['Leave Type']}
                    activeTab="Leave Type"
                />

                {/* Main Content Split */}
                <div className="flex flex-1 overflow-hidden relative">
                    <Sidebar 
                        title="Leave Type" 
                        items={records} 
                        nameField="name1" 
                        onItemClick={handleSidebarClick} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onViewAll={() => navigate('/leave-type-list')}
                        onAddNew={handleNew}
                    />

                    <LeaveTypeForm 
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

export default LeaveTypePage;
