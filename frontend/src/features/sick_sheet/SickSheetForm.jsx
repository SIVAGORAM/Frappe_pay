import React from 'react';
import { Plus, Save, X, Trash, Calendar } from 'lucide-react';

export const SickSheetForm = ({ formData, onChange, onTableChange, onSave, onNew, onDelete, isNewRecord }) => {
    
    // Handler for Child Table Changes
    const addTableRow = () => {
        const newRow = {
            refno: '', sick_type: '', hospital_name: '', submitted_date: '', status: 'Active', actions: ''
        };
        onTableChange([...(formData.table_tntr || []), newRow]);
    };

    const updateTableRow = (index, field, value) => {
        const newRows = [...(formData.table_tntr || [])];
        newRows[index] = { ...newRows[index], [field]: value };
        onTableChange(newRows);
    };

    const removeTableRow = (index) => {
        const newRows = [...(formData.table_tntr || [])];
        newRows.splice(index, 1);
        onTableChange(newRows);
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            {/* Form Scroll Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="max-w-5xl mx-auto px-8 py-8">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                {isNewRecord ? 'New Sick Sheet' : formData.employee_name || 'Edit Sick Sheet'}
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">Manage employee sick leave records.</p>
                        </div>
                        <div className="flex gap-2">
                             <button onClick={onNew} className="text-gray-500 hover:text-green-600 p-2 rounded-full hover:bg-green-50 transition-colors" title="New">
                                <Plus size={18} /> 
                             </button>
                             <button onClick={onDelete} disabled={isNewRecord} className="text-gray-500 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors disabled:opacity-30" title="Delete">
                                <Trash size={18} />
                             </button>
                        </div>
                    </div>

                    {/* Sticky Toolbar */}
                    <div className="flex items-center justify-end gap-3 mb-8 sticky top-0 bg-white/95 backdrop-blur z-10 py-2 border-b border-gray-100 -mx-8 px-8">
                        <button onClick={onSave} className="flex items-center gap-2 px-4 py-2 bg-[#008ec0] text-white rounded-md hover:bg-[#007aaa] shadow-sm transition-all text-sm font-medium">
                            <Save size={14} /> Save Record
                        </button>
                        <button onClick={onNew} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 shadow-sm transition-all text-sm font-medium">
                            <X size={14} /> Cancel
                        </button>
                    </div>

                    {/* Form Grid */}
                    <div className="space-y-8">
                        
                        {/* 1. Basic Employee Info */}
                        <div className="grid grid-cols-12 gap-8">
                            {/* Profile Image Column (Left) */}
                            <div className="col-span-12 md:col-span-3">
                                <div className="flex flex-col items-center p-4 border-2 border-dashed border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-center cursor-pointer">
                                    <div className="w-24 h-24 bg-gray-200 rounded-full mb-3 flex items-center justify-center overflow-hidden">
                                        {formData.profile_image ? (
                                            <img src={formData.profile_image} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-gray-400 text-xs">No Image</span>
                                        )}
                                    </div>
                                    <span className="text-xs text-blue-600 font-medium">Upload Profile Image</span>
                                    {/* Mock Input */}
                                    <input type="file" className="hidden" /> 
                                </div>
                            </div>

                            {/* Main Details (Right) */}
                            <div className="col-span-12 md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Employee Name <span className="text-red-500">*</span></label>
                                    <input type="text" name="employee_name" value={formData.employee_name} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" placeholder="Full Name"/>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Employee ID</label>
                                    <input type="text" name="employee_id" value={formData.employee_id} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" placeholder="EMP-XXX"/>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Department</label>
                                    <input type="text" name="department" value={formData.department} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Designation</label>
                                    <input type="text" name="designation" value={formData.designation} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Location</label>
                                    <input type="text" name="location" value={formData.location} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Gender</label>
                                    <select name="gender" value={formData.gender} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none bg-white">
                                        <option value="">Select...</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Status</label>
                                    <select name="status" value={formData.status} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none bg-white">
                                        <option value="Draft">Draft</option>
                                        <option value="Submitted">Submitted</option>
                                        <option value="Approved">Approved</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* 2. Employee Sick Details (Child Table) */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Employee Sick Details</h3>
                                <button onClick={addTableRow} className="flex items-center gap-1 text-xs font-medium text-[#008ec0] hover:text-[#007aaa] bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
                                    <Plus size={12} /> Add Row
                                </button>
                            </div>
                            
                            <div className="border border-gray-200 rounded-lg overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider border-b border-gray-200">
                                        <tr>
                                            <th className="px-4 py-3 w-12 text-center">#</th>
                                            <th className="px-4 py-3">Ref No</th>
                                            <th className="px-4 py-3">Sick Type</th>
                                            <th className="px-4 py-3">Hospital Name</th>
                                            <th className="px-4 py-3">Submitted Date</th>
                                            <th className="px-4 py-3 w-32">Status</th>
                                            <th className="px-4 py-3">Actions</th>
                                            <th className="px-4 py-3 w-12"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {(formData.table_tntr || []).map((row, idx) => (
                                            <tr key={idx} className="group hover:bg-blue-50/30 transition-colors">
                                                <td className="px-4 py-2 text-center text-gray-400 text-xs font-medium">{idx + 1}</td>
                                                
                                                {/* Ref No */}
                                                <td className="px-4 py-2">
                                                    <input 
                                                        type="text" 
                                                        value={row.refno} 
                                                        onChange={(e) => updateTableRow(idx, 'refno', e.target.value)} 
                                                        className="w-full h-8 px-2 border border-gray-200 rounded text-sm focus:border-[#008ec0] focus:ring-1 focus:ring-[#008ec0] outline-none bg-white transition-all shadow-sm" 
                                                        placeholder="Ref..."
                                                    />
                                                </td>

                                                {/* Sick Type */}
                                                <td className="px-4 py-2">
                                                    <input 
                                                        type="text" 
                                                        value={row.sick_type} 
                                                        onChange={(e) => updateTableRow(idx, 'sick_type', e.target.value)} 
                                                        className="w-full h-8 px-2 border border-gray-200 rounded text-sm focus:border-[#008ec0] focus:ring-1 focus:ring-[#008ec0] outline-none bg-white transition-all shadow-sm" 
                                                        placeholder="Type..."
                                                    />
                                                </td>

                                                {/* Hospital */}
                                                <td className="px-4 py-2">
                                                    <input 
                                                        type="text" 
                                                        value={row.hospital_name} 
                                                        onChange={(e) => updateTableRow(idx, 'hospital_name', e.target.value)} 
                                                        className="w-full h-8 px-2 border border-gray-200 rounded text-sm focus:border-[#008ec0] focus:ring-1 focus:ring-[#008ec0] outline-none bg-white transition-all shadow-sm" 
                                                        placeholder="Hospital..."
                                                    />
                                                </td>

                                                {/* Submitted Date */}
                                                <td className="px-4 py-2">
                                                    <input 
                                                        type="date" 
                                                        value={row.submitted_date} 
                                                        onChange={(e) => updateTableRow(idx, 'submitted_date', e.target.value)} 
                                                        className="w-full h-8 px-2 border border-gray-200 rounded text-sm focus:border-[#008ec0] focus:ring-1 focus:ring-[#008ec0] outline-none bg-white transition-all shadow-sm text-gray-600"
                                                    />
                                                </td>

                                                {/* Status */}
                                                <td className="px-4 py-2">
                                                    <select 
                                                        value={row.status} 
                                                        onChange={(e) => updateTableRow(idx, 'status', e.target.value)} 
                                                        className="w-full h-8 px-2 border border-gray-200 rounded text-sm focus:border-[#008ec0] focus:ring-1 focus:ring-[#008ec0] outline-none bg-white transition-all shadow-sm"
                                                    >
                                                        <option value="Active">Active</option>
                                                        <option value="InActive">InActive</option>
                                                    </select>
                                                </td>
                                                
                                                {/* Actions Data */}
                                                <td className="px-4 py-2">
                                                    <input 
                                                        type="text" 
                                                        value={row.actions} 
                                                        onChange={(e) => updateTableRow(idx, 'actions', e.target.value)} 
                                                        className="w-full h-8 px-2 border border-gray-200 rounded text-sm focus:border-[#008ec0] focus:ring-1 focus:ring-[#008ec0] outline-none bg-white transition-all shadow-sm" 
                                                        placeholder="Action info..."
                                                    />
                                                </td>

                                                {/* Delete Button */}
                                                <td className="px-4 py-2 text-center">
                                                    <button 
                                                        onClick={() => removeTableRow(idx)} 
                                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                                                        title="Remove Row"
                                                    >
                                                        <Trash size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {(!formData.table_tntr || formData.table_tntr.length === 0) && (
                                            <tr>
                                                <td colSpan="7" className="px-4 py-8 text-center text-gray-400 text-xs">No sick details added yet.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* 3. New Sick Sheet Section (Matching JSON 'new_sicksheet_section') */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">New Sick Sheet Entry</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Sick Type</label>
                                    <input type="text" name="sick_type" value={formData.sick_type} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Hospital Name</label>
                                    <input type="text" name="hospital_name" value={formData.hospital_name} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Submitted Date</label>
                                    <input type="date" name="submitted_date" value={formData.submitted_date} onChange={onChange} className="w-full h-9 border border-gray-300 rounded px-3 text-sm focus:border-[#008ec0] outline-none" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};
