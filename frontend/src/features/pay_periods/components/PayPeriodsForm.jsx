import React from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const PayPeriodsForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
    const handleAddRow = () => {
        const newRow = {
            from_date: '',
            to_date: '',
            payroll_processed_: 'No',
            no_of_emps_processed: 0,
            locked: 'No',
            working_days: 0
        };
        const newList = [...(formData.monthly || []), newRow];
        onChange({ target: { name: 'monthly', value: newList } });
    };

    const handleRemoveRow = (index) => {
        const newList = [...(formData.monthly || [])];
        newList.splice(index, 1);
        onChange({ target: { name: 'monthly', value: newList } });
    };

    const handleRowChange = (index, field, value) => {
        const newList = [...(formData.monthly || [])];
        newList[index] = { ...newList[index], [field]: value };
        onChange({ target: { name: 'monthly', value: newList } });
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-6xl mx-auto">
                    
                    {/* Toolbar */}
                    <div className="flex justify-end gap-2 mb-6">
                        <button onClick={onNew} className="flex items-center gap-1 px-3 py-1 bg-white border border-[#ddd] rounded hover:bg-[#f9f9f9] text-[12px] text-[#333] shadow-sm">
                            <Plus size={12} className="text-blue-600" /> New
                        </button>
                        <button onClick={onDelete} disabled={isNewRecord} className={`flex items-center gap-1 px-3 py-1 bg-white border border-[#ddd] rounded hover:bg-[#f9f9f9] text-[12px] text-[#333] shadow-sm ${isNewRecord ? 'opacity-50 cursor-not-allowed' : ''}`}>
                            <Trash size={12} className="text-red-600" /> Delete
                        </button>
                        <button onClick={onSave} className="flex items-center gap-1 px-3 py-1 bg-white border border-[#ddd] rounded hover:bg-[#f9f9f9] text-[12px] text-[#333] shadow-sm">
                            <Save size={12} className="text-purple-600" /> Save
                        </button>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4 mb-8">
                        <h3 className="text-sm font-semibold text-gray-700 border-b pb-2 mb-4">Pay Periods Setup</h3>
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Year</div>
                            <input 
                                type="number" 
                                name="year" 
                                value={formData.year} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Payroll Type</div>
                            <select 
                                name="payroll_type" 
                                value={formData.payroll_type} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors bg-white appearance-none"
                            >
                                <option value="Monthly">Monthly</option>
                            </select>
                        </div>
                    </div>

                    {/* Child Table */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b pb-2">
                            <h3 className="text-sm font-semibold text-gray-700">Monthly Periods</h3>
                            <button onClick={handleAddRow} className="flex items-center gap-1 text-[12px] text-blue-600 hover:text-blue-700">
                                <Plus size={14} /> Add Month
                            </button>
                        </div>
                        
                        <div className="border rounded overflow-hidden">
                            <table className="w-full text-[13px] text-left">
                                <thead className="bg-[#f7f7f7] text-[#333] font-medium border-b">
                                    <tr>
                                        <th className="p-2 w-10">No.</th>
                                        <th className="p-2">From Date</th>
                                        <th className="p-2">To Date</th>
                                        <th className="p-2">Processed?</th>
                                        <th className="p-2">Emps Processed</th>
                                        <th className="p-2">Locked</th>
                                        <th className="p-2">Coming Days</th>
                                        <th className="p-2 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {(formData.monthly || []).map((row, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50 group">
                                            <td className="p-2 text-center text-gray-400">{idx + 1}</td>
                                            <td className="p-2">
                                                <input 
                                                    type="date" 
                                                    value={row.from_date} 
                                                    onChange={(e) => handleRowChange(idx, 'from_date', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="date" 
                                                    value={row.to_date} 
                                                    onChange={(e) => handleRowChange(idx, 'to_date', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                <select 
                                                    value={row.payroll_processed_} 
                                                    onChange={(e) => handleRowChange(idx, 'payroll_processed_', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none text-gray-600"
                                                >
                                                    <option value="Yes">Yes</option>
                                                    <option value="No">No</option>
                                                </select>
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="number" 
                                                    value={row.no_of_emps_processed} 
                                                    onChange={(e) => handleRowChange(idx, 'no_of_emps_processed', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                 <select 
                                                    value={row.locked} 
                                                    onChange={(e) => handleRowChange(idx, 'locked', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none text-gray-600"
                                                >
                                                    <option value="Yes">Yes</option>
                                                    <option value="No">No</option>
                                                </select>
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="number" 
                                                    value={row.working_days} 
                                                    onChange={(e) => handleRowChange(idx, 'working_days', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2 text-center">
                                                <button 
                                                    onClick={() => handleRemoveRow(idx)}
                                                    className="text-[#999] hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                                >
                                                    <Trash size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {(formData.monthly || []).length === 0 && (
                                        <tr>
                                            <td colSpan="8" className="p-4 text-center text-gray-400 italic">
                                                No monthly periods added.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
