import React, { useState, useEffect } from 'react';
import { AppLayout } from '../../components/layout/AppLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { useFrappe } from '../../hooks/useFrappe';
import { PayeSlabsAPI } from './services/api';
import { useNavigate, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { Trash, Plus } from 'lucide-react';

const PayeSlabsPage = () => {
    const { call } = useFrappe();
    const navigate = useNavigate();
    const location = useLocation();
    const [records, setRecords] = useState([]);
    const [currentEditName, setCurrentEditName] = useState(null);
    const [formData, setFormData] = useState({
        year: new Date().getFullYear(),
        payroll_type: 'Monthly',
        paye_refliefmonthly: 0.0,
        paye_with_holding_for_non_residents: '',
        table_fomh: []
    });

    useEffect(() => {
        const fetch = async () => {
            const data = await PayeSlabsAPI.getList(call);
            setRecords(data);
            
            if (location.state?.editRecord) {
                // Must fetch full doc for child table
                const fullDoc = await PayeSlabsAPI.get(call, location.state.editRecord.name);
                handleEdit(fullDoc);
            } else if (location.state?.createNew) {
                handleNew();
            }
        };
        fetch();
    }, [call, location.state]);

    const handleEdit = (record) => {
        setCurrentEditName(record.name);
        setFormData({
            ...record,
            table_fomh: record.table_fomh || []
        });
    };

    const handleNew = () => {
        setCurrentEditName(null);
        setFormData({
            year: new Date().getFullYear(),
            payroll_type: 'Monthly',
            paye_refliefmonthly: 0.0,
            paye_with_holding_for_non_residents: '',
            table_fomh: []
        });
    };

    const handleSave = async () => {
        if (!formData.year) {
            alert('Year is required');
            return;
        }
        try {
            await PayeSlabsAPI.save(call, formData, !currentEditName);
            const data = await PayeSlabsAPI.getList(call);
            setRecords(data);
            if (!currentEditName) {
                // Try to find the new record. Since year isn't unique, we might just reload or pick first matches.
                // Or just clear form. For now, let's keep it simple.
                 // Ideally we get the name from response but standard call wrapper might not return it directly unless modified.
                 // We'll just refresh.
            }
            alert('Saved successfully');
            // Re-fetch to get any updates
            const refreshedData = await PayeSlabsAPI.getList(call);
            setRecords(refreshedData);
            
             // If we were creating, maybe switch to edit mode of the one with same year? 
             // Simplification: just stay on form.
        } catch (e) {
            console.error(e);
            alert('Error saving');
        }
    };

    const handleDelete = async () => {
        if (!currentEditName) return;
        if (confirm('Delete this record?')) {
            try {
                await PayeSlabsAPI.delete(call, currentEditName);
                const data = await PayeSlabsAPI.getList(call);
                setRecords(data);
                handleNew();
            } catch (e) {
                console.error(e);
                alert('Error deleting');
            }
        }
    };

    const addRow = () => {
        setFormData({
            ...formData,
            table_fomh: [
                ...formData.table_fomh,
                {
                    from_date: '',
                    to_date: '',
                    tax_from: '',
                    tax_to: '',
                    min_amount: 0,
                    paye_percent: 0
                }
            ]
        });
    };

    const removeRow = (index) => {
        const newRows = [...formData.table_fomh];
        newRows.splice(index, 1);
        setFormData({ ...formData, table_fomh: newRows });
    };

    const updateRow = (index, field, value) => {
        const newRows = [...formData.table_fomh];
        newRows[index] = { ...newRows[index], [field]: value };
        setFormData({ ...formData, table_fomh: newRows });
    };

    const handleFetchFull = async (item) => {
         const fullDoc = await PayeSlabsAPI.get(call, item.name);
         handleEdit(fullDoc);
    };


    return (
        <AppLayout>
            <div className="flex flex-col h-full w-full bg-gray-50">
                <Breadcrumbs items={['Paye Slabs', 'Form']} />
                <div className="flex flex-1 overflow-hidden">
                    <Sidebar 
                        title="Paye Slabs" 
                        items={records} 
                        nameField="name" // Use name (ID) or combine year
                        displayField="year" // Custom prop support assumed or just nameField
                        onItemClick={handleFetchFull} 
                        selectedItem={records.find(r => r.name === currentEditName)} 
                        onAddNew={handleNew}
                        onViewAll={() => navigate('/paye-slabs-list')}
                    />
                    <div className="flex-1 p-8 overflow-y-auto">
                        <div className="bg-white rounded shadow p-6 max-w-4xl mx-auto">
                            <h2 className="text-xl font-bold mb-6 text-gray-800">
                                {currentEditName ? 'Edit Paye Slab' : 'New Paye Slab'}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Year</label>
                                    <input 
                                        type="number" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.year || ''}
                                        onChange={e => setFormData({...formData, year: parseInt(e.target.value)})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Payroll Type</label>
                                    <select
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.payroll_type || 'Monthly'}
                                        onChange={e => setFormData({...formData, payroll_type: e.target.value})}
                                    >
                                        <option value="Monthly">Monthly</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Relief (Monthly)</label>
                                    <input 
                                        type="number" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.paye_refliefmonthly || 0}
                                        onChange={e => setFormData({...formData, paye_refliefmonthly: parseFloat(e.target.value)})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Withholding (Non-Residents)</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 w-full border rounded p-2 text-sm"
                                        value={formData.paye_with_holding_for_non_residents || ''}
                                        onChange={e => setFormData({...formData, paye_with_holding_for_non_residents: e.target.value})}
                                    />
                                </div>
                            </div>

                            {/* Child Table */}
                            <div className="border-t pt-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-semibold text-gray-700">Slab Items</h3>
                                    <button 
                                        onClick={addRow}
                                        className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded text-sm hover:bg-blue-100"
                                    >
                                        <Plus size={16} /> Add Row
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-gray-500 bg-gray-50">
                                            <tr>
                                                <th className="p-2">From Date</th>
                                                <th className="p-2">To Date</th>
                                                <th className="p-2">Tax From</th>
                                                <th className="p-2">Tax To</th>
                                                <th className="p-2">Min Amount</th>
                                                <th className="p-2">Percentage</th>
                                                <th className="p-2 w-10"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {formData.table_fomh && formData.table_fomh.map((row, index) => (
                                                <tr key={index} className="border-b last:border-0 hover:bg-gray-50">
                                                     <td className="p-2">
                                                        <input 
                                                            type="date" 
                                                            className="w-full border rounded p-1"
                                                            value={row.from_date || ''}
                                                            onChange={e => updateRow(index, 'from_date', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="p-2">
                                                        <input 
                                                            type="date" 
                                                            className="w-full border rounded p-1"
                                                            value={row.to_date || ''}
                                                            onChange={e => updateRow(index, 'to_date', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="p-2">
                                                        <input 
                                                            type="text" 
                                                            className="w-full border rounded p-1"
                                                            value={row.tax_from || ''}
                                                            onChange={e => updateRow(index, 'tax_from', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="p-2">
                                                        <input 
                                                            type="text" 
                                                            className="w-full border rounded p-1"
                                                            value={row.tax_to || ''}
                                                            onChange={e => updateRow(index, 'tax_to', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="p-2">
                                                        <input 
                                                            type="number" 
                                                            className="w-full border rounded p-1"
                                                            value={row.min_amount || 0}
                                                            onChange={e => updateRow(index, 'min_amount', parseFloat(e.target.value))}
                                                        />
                                                    </td>
                                                    <td className="p-2">
                                                        <input 
                                                            type="number" 
                                                            className="w-full border rounded p-1"
                                                            value={row.paye_percent || 0}
                                                            onChange={e => updateRow(index, 'paye_percent', parseFloat(e.target.value))}
                                                        />
                                                    </td>
                                                    <td className="p-2 text-center">
                                                        <button 
                                                            onClick={() => removeRow(index)}
                                                            className="text-red-400 hover:text-red-600"
                                                        >
                                                            <Trash size={16} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {(!formData.table_fomh || formData.table_fomh.length === 0) && (
                                                <tr>
                                                    <td colSpan="7" className="p-4 text-center text-gray-400">
                                                        No items added.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 mt-6">
                                {currentEditName && (
                                    <button 
                                        onClick={handleDelete}
                                        className="px-4 py-2 bg-red-50 text-red-600 rounded hover:bg-red-100"
                                    >
                                        Delete
                                    </button>
                                )}
                                <button 
                                    onClick={handleSave}
                                    className="px-4 py-2 bg-[#008EC0] text-white rounded hover:bg-[#007aaa]"
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default PayeSlabsPage;
