
import React, { useState } from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const BenefitsForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
    // Child Table helper
    const handleAddRow = () => {
        const newRow = {
            social_security: '',
            social_security_on: 'Gross',
            employee_contribution: 0,
            employer_contribution: 0,
            employee_amt: 0,
            employer_amt: 0,
            applicable: 'Yes'
        };
        const newList = [...(formData.item || []), newRow];
        onChange({ target: { name: 'item', value: newList } });
    };

    const handleRowChange = (index, field, value) => {
        const newList = [...(formData.item || [])];
        newList[index] = { ...newList[index], [field]: value };
        onChange({ target: { name: 'item', value: newList } });
    };

    const handleRemoveRow = (index) => {
        const newList = (formData.item || []).filter((_, i) => i !== index);
        onChange({ target: { name: 'item', value: newList } });
    };

     // Month Options
    const months = [
        "January", "February", "March", "April", "May", "June", 
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            <div className="flex-1 overflow-y-auto px-6 py-4">
                <div className="max-w-[700px] mx-auto">
                    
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

                    <h2 className="text-xl font-bold mb-6 text-center text-[#444]">Benefits Setup</h2>

                    <div className="space-y-3 mb-8">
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
                            <h3 className="font-semibold text-[#444] text-[13px]">Benefits Items</h3>
                            <button onClick={handleAddRow} className="flex items-center gap-1 px-2 py-0.5 bg-white border border-[#ccc] rounded hover:bg-[#f9f9f9] text-[11px] text-[#333] shadow-sm">
                                <Plus size={10} /> Add Item
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-[13px] border-collapse">
                                <thead className="bg-[#f7f7f7] border-b border-[#ddd]">
                                    <tr>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee] w-10 text-center">#</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">Social Security</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">On</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">EE %</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">ER %</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">EE Amt</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">ER Amt</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">Reg Code</th>
                                        <th className="p-2 font-semibold text-[#555] border-r border-[#eee]">Applicable</th>
                                        <th className="p-2 w-10 text-center"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(formData.item || []).map((row, idx) => (
                                        <tr key={idx} className="border-b border-[#eee] hover:bg-[#fefefe]">
                                            <td className="p-2 text-center text-[#888] border-r border-[#eee]">{idx + 1}</td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="text"
                                                    value={row.social_security || ''}
                                                    onChange={(e) => handleRowChange(idx, 'social_security', e.target.value)}
                                                    className="w-20 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1"
                                                />
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <select 
                                                    value={row.social_security_on || 'Gross'}
                                                    onChange={(e) => handleRowChange(idx, 'social_security_on', e.target.value)}
                                                    className="w-16 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1"
                                                >
                                                    <option value="Gross">Gross</option>
                                                    <option value="Basic">Basic</option>
                                                </select>
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="number"
                                                    value={row.employee_contribution || 0}
                                                    onChange={(e) => handleRowChange(idx, 'employee_contribution', e.target.value)}
                                                    className="w-12 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1 text-right"
                                                />
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="number"
                                                    value={row.employer_contribution || 0}
                                                    onChange={(e) => handleRowChange(idx, 'employer_contribution', e.target.value)}
                                                    className="w-12 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1 text-right"
                                                />
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="number"
                                                    value={row.employee_amt || 0}
                                                    onChange={(e) => handleRowChange(idx, 'employee_amt', e.target.value)}
                                                    className="w-16 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1 text-right"
                                                />
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="number"
                                                    value={row.employer_amt || 0}
                                                    onChange={(e) => handleRowChange(idx, 'employer_amt', e.target.value)}
                                                    className="w-16 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1 text-right"
                                                />
                                            </td>
                                             <td className="p-2 border-r border-[#eee]">
                                                <input 
                                                    type="text"
                                                    value={row.regional_code || ''}
                                                    onChange={(e) => handleRowChange(idx, 'regional_code', e.target.value)}
                                                    className="w-16 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1"
                                                />
                                            </td>
                                            <td className="p-2 border-r border-[#eee]">
                                                <select 
                                                    value={row.applicable || 'Yes'}
                                                    onChange={(e) => handleRowChange(idx, 'applicable', e.target.value)}
                                                    className="w-16 bg-transparent focus:outline-none focus:bg-[#f0f8ff] rounded px-1"
                                                >
                                                    <option value="Yes">Yes</option>
                                                    <option value="No">No</option>
                                                </select>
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
                                    {(formData.item || []).length === 0 && (
                                        <tr>
                                            <td colSpan="10" className="p-4 text-center text-[#999] italic">
                                                No benefits items added.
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
