import React from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const StatutoryInterestForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
    const handleAddRow = () => {
        const newRow = {
            from_date: '',
            to_date: '',
            intrest_rate: 0,
            budget_from_year: 0,
            budget_to_year: 0
        };
        const newList = [...(formData.table || []), newRow];
        onChange({ target: { name: 'table', value: newList } });
    };

    const handleRemoveRow = (index) => {
        const newList = [...(formData.table || [])];
        newList.splice(index, 1);
        onChange({ target: { name: 'table', value: newList } });
    };

    const handleRowChange = (index, field, value) => {
        const newList = [...(formData.table || [])];
        newList[index] = { ...newList[index], [field]: value };
        onChange({ target: { name: 'table', value: newList } });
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

                    {/* Form Layout: Just the table primarily */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b pb-2">
                            <h3 className="text-sm font-semibold text-gray-700">Interest Rates</h3>
                            <button onClick={handleAddRow} className="flex items-center gap-1 text-[12px] text-blue-600 hover:text-blue-700">
                                <Plus size={14} /> Add Interest Rate
                            </button>
                        </div>
                        
                        <div className="border rounded overflow-hidden">
                            <table className="w-full text-[13px] text-left">
                                <thead className="bg-[#f7f7f7] text-[#333] font-medium border-b">
                                    <tr>
                                        <th className="p-2 w-10">No.</th>
                                        <th className="p-2">From Date</th>
                                        <th className="p-2">To Date</th>
                                        <th className="p-2">Interest Rate (%)</th>
                                        <th className="p-2">Budget From Year</th>
                                        <th className="p-2">Budget To Year</th>
                                        <th className="p-2 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {(formData.table || []).map((row, idx) => (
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
                                                <input 
                                                    type="number" 
                                                    step="0.01"
                                                    value={row.intrest_rate} 
                                                    onChange={(e) => handleRowChange(idx, 'intrest_rate', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="number" 
                                                    value={row.budget_from_year} 
                                                    onChange={(e) => handleRowChange(idx, 'budget_from_year', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="number" 
                                                    value={row.budget_to_year} 
                                                    onChange={(e) => handleRowChange(idx, 'budget_to_year', e.target.value)}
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
                                    {(formData.table || []).length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="p-4 text-center text-gray-400 italic">
                                                No interest rates defined.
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
