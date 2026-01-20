
import React, { useState } from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const PayBandsForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
    // Child Table helper
    const handleAddRow = () => {
        const newRow = {
            earnings: '',
            minimum: 0,
            maximum: 0
        };
        const newList = [...(formData.items || []), newRow];
        onChange({ target: { name: 'items', value: newList } });
    };

    const handleRowChange = (index, field, value) => {
        const newList = [...(formData.items || [])];
        newList[index] = { ...newList[index], [field]: value };
        onChange({ target: { name: 'items', value: newList } });
    };

    const handleRemoveRow = (index) => {
        const newList = (formData.items || []).filter((_, i) => i !== index);
        onChange({ target: { name: 'items', value: newList } });
    };

    // Month Options
    const months = [
        "January", "February", "March", "April", "May", "June", 
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            <div className="flex-1 overflow-y-auto px-6 py-4">
                <div className="max-w-[800px] mx-auto">
                    
                     {/* Toolbar */}
                    <div className="flex justify-center gap-2 mb-6 mt-2">
                        <button onClick={onNew} className="flex items-center gap-1 px-3 py-1 bg-white border border-[#ddd] rounded hover:bg-[#f9f9f9] text-[12px] text-[#333] shadow-sm">
                            <Plus size={12} className="text-green-600" /> New
                        </button>
                        <button onClick={onSave} className="flex items-center gap-1 px-3 py-1 bg-white border border-[#ddd] rounded hover:bg-[#f9f9f9] text-[12px] text-[#333] shadow-sm">
                            <Save size={12} className="text-blue-600" /> Save
                        </button>
                        <button onClick={onDelete} disabled={isNewRecord} className="flex items-center gap-1 px-3 py-1 bg-white border border-[#ddd] rounded hover:bg-[#f9f9f9] text-[12px] text-[#333] shadow-sm disabled:opacity-50">
                            <Trash size={12} className="text-red-600" /> Delete
                        </button>
                    </div>

                    <h2 className="text-xl font-bold mb-6 text-center text-[#444]">Pay Band Configuration</h2>

                    <div className="space-y-3 mb-8">
                         <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Name</div>
                            <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <input 
                                    type="text" name="name1" value={formData.name1} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Description</div>
                            <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <input 
                                    type="text" name="description" value={formData.description} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Currency</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="currency" value={formData.currency} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="TZS">TZS</option>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Year</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="year" value={formData.year} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="">Select Year...</option>
                                    <option value="2024">2024</option>
                                    <option value="2025">2025</option>
                                    <option value="2026">2026</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Month</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="month" value={formData.month} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="">Select Month...</option>
                                    {months.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Child Table Section (Adapted) */}
                    <div className="border border-[#ddd] rounded overflow-hidden">
                        <div className="bg-[#f0f0f0] px-4 py-2 border-b border-[#ddd] flex justify-between items-center">
                            <h3 className="font-semibold text-[#444] text-[13px]">Pay Band Items</h3>
                            <button onClick={handleAddRow} className="flex items-center gap-1 px-2 py-0.5 bg-white border border-[#ccc] rounded hover:bg-[#f9f9f9] text-[11px] text-[#333] shadow-sm">
                                <Plus size={10} /> Add Item
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-[13px] border-collapse">
                                <thead className="bg-[#f7f7f7] border-b border-[#ddd]">
                                    <tr>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee] w-10 text-center">#</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">Earnings Component</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">Minimum</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">Maximum</th>
                                        <th className="p-2 w-10 text-center"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(formData.items || []).map((row, idx) => (
                                        <tr key={idx} className="border-b border-[#eee] hover:bg-[#fefefe]">
                                            <td className="p-2 text-center text-[#888] border-r border-[#eee]">{idx + 1}</td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="text"
                                                    value={row.earnings || ''}
                                                    onChange={(e) => handleRowChange(idx, 'earnings', e.target.value)}
                                                    placeholder="Earning Name"
                                                    className="w-full bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1"
                                                />
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="number"
                                                    value={row.minimum || 0}
                                                    onChange={(e) => handleRowChange(idx, 'minimum', e.target.value)}
                                                    className="w-32 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1"
                                                />
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="number"
                                                    value={row.maximum || 0}
                                                    onChange={(e) => handleRowChange(idx, 'maximum', e.target.value)}
                                                    className="w-32 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1"
                                                />
                                            </td>
                                            <td className="p-2 text-center">
                                                <button 
                                                    onClick={() => handleRemoveRow(idx)}
                                                    className="text-[#999] hover:text-red-500 transition-colors"
                                                >
                                                    <Trash size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {(formData.items || []).length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="p-4 text-center text-[#999] italic">
                                                No items added.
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
