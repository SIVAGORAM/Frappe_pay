import React from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const NotesForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
    const handleAddRow = () => {
        const newRow = {
            date: '',
            remarks: '',
            remarks_by: '',
            actions: ''
        };
        const newList = [...(formData.table_jycs || []), newRow];
        onChange({ target: { name: 'table_jycs', value: newList } });
    };

    const handleRemoveRow = (index) => {
        const newList = [...(formData.table_jycs || [])];
        newList.splice(index, 1);
        onChange({ target: { name: 'table_jycs', value: newList } });
    };

    const handleRowChange = (index, field, value) => {
        const newList = [...(formData.table_jycs || [])];
        newList[index] = { ...newList[index], [field]: value };
        onChange({ target: { name: 'table_jycs', value: newList } });
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto">
                    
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

                    {/* Master Fields */}
                    <div className="space-y-4 mb-8">
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">New Remark</div>
                            <input 
                                type="text" 
                                name="new_remark" 
                                value={formData.new_remark} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                    </div>

                    {/* Child Table */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b pb-2">
                            <h3 className="text-sm font-semibold text-gray-700">Remarks History</h3>
                            <button onClick={handleAddRow} className="flex items-center gap-1 text-[12px] text-blue-600 hover:text-blue-700">
                                <Plus size={14} /> Add Remark
                            </button>
                        </div>
                        
                        <div className="border rounded overflow-hidden">
                            <table className="w-full text-[13px] text-left">
                                <thead className="bg-[#f7f7f7] text-[#333] font-medium border-b">
                                    <tr>
                                        <th className="p-2 w-10">No.</th>
                                        <th className="p-2">Date</th>
                                        <th className="p-2">Remarks</th>
                                        <th className="p-2">Remarks By</th>
                                        <th className="p-2">Actions</th>
                                        <th className="p-2 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {(formData.table_jycs || []).map((row, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50 group">
                                            <td className="p-2 text-center text-gray-400">{idx + 1}</td>
                                            <td className="p-2">
                                                <input 
                                                    type="date" 
                                                    value={row.date} 
                                                    onChange={(e) => handleRowChange(idx, 'date', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="text" 
                                                    value={row.remarks} 
                                                    onChange={(e) => handleRowChange(idx, 'remarks', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="text" 
                                                    value={row.remarks_by} 
                                                    onChange={(e) => handleRowChange(idx, 'remarks_by', e.target.value)}
                                                    className="w-full bg-transparent focus:outline-none focus:border-b focus:border-blue-500"
                                                />
                                            </td>
                                            <td className="p-2">
                                                <input 
                                                    type="text" 
                                                    value={row.actions} 
                                                    onChange={(e) => handleRowChange(idx, 'actions', e.target.value)}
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
                                    {(formData.table_jycs || []).length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="p-4 text-center text-gray-400 italic">
                                                No remarks history.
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
