import React, { useState, useEffect } from 'react';
import { Plus, Save, X, Trash, FileSpreadsheet, FileText } from 'lucide-react';
import { Combobox } from '../../components/ui/Select/Combobox';

export const SetupForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord, groupOptions = [] }) => {
    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            {/* Form Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="max-w-3xl mx-auto px-8 py-8">
                    
                    {/* Header / Title Area (Optional, implies Context) */}
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">{isNewRecord ? 'New Entry' : formData.name1 || 'Edit Entry'}</h2>
                            <p className="text-sm text-gray-500 mt-1">Manage your setup details below.</p>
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

                    {/* Toolbar - Floating or Inline? Lets keep inline but cleaner */}
                    <div className="flex items-center justify-end gap-3 mb-8 sticky top-0 bg-white/95 backdrop-blur z-10 py-2 border-b border-gray-100 -mx-8 px-8">
                        <button onClick={onSave} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm transition-all text-sm font-medium">
                            <Save size={14} /> Save Changes
                        </button>
                        <button onClick={onNew} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 shadow-sm transition-all text-sm font-medium">
                            <X size={14} /> Cancel
                        </button>
                    </div>

                    {/* Form Fields - Modern Stacked Layout or Clean Grid */}
                    <div className="grid grid-cols-1 gap-y-6">
                        {/* Name */}
                        <div className="grid grid-cols-12 gap-6 items-center">
                            <label className="col-span-3 text-sm font-medium text-gray-600 text-right">Name <span className="text-red-500">*</span></label>
                            <div className="col-span-7">
                                <input 
                                    type="text" name="name1" value={formData.name1} onChange={onChange}
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                    placeholder="Enter Name..."
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="grid grid-cols-12 gap-6 items-center">
                             <label className="col-span-3 text-sm font-medium text-gray-600 text-right">Description</label>
                             <div className="col-span-7">
                                <input 
                                    type="text" name="description" value={formData.description} onChange={onChange}
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                             </div>
                        </div>

                        {/* Active */}
                        <div className="grid grid-cols-12 gap-6 items-center">
                             <label className="col-span-3 text-sm font-medium text-gray-600 text-right">Active?</label>
                             <div className="col-span-4">
                                <select 
                                    name="active_" value={formData.active_} onChange={onChange}
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none bg-white"
                                >
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                             </div>
                        </div>

                         <div className="my-2 border-t border-gray-100 col-span-12"></div>

                        {/* Process Type */}
                        <div className="grid grid-cols-12 gap-6 items-center">
                            <label className="col-span-3 text-sm font-medium text-gray-600 text-right">Process Type</label>
                            <div className="col-span-4">
                                <select 
                                    name="process_type" value={formData.process_type} onChange={onChange}
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none bg-white"
                                >
                                    <option value="Auto">Auto</option>
                                    <option value="Biometric">Biometric</option>
                                </select>
                            </div>
                        </div>

                        {/* T1 Code */}
                        <div className="grid grid-cols-12 gap-6 items-center">
                             <label className="col-span-3 text-sm font-medium text-gray-600 text-right">T1 Code</label>
                             <div className="col-span-7">
                                <input 
                                    type="text" name="t1_code" value={formData.t1_code} onChange={onChange}
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                             </div>
                        </div>

                        {/* Cost Category */}
                        <div className="grid grid-cols-12 gap-6 items-center">
                             <label className="col-span-3 text-sm font-medium text-gray-600 text-right">Cost Category</label>
                             <div className="col-span-7">
                                <input 
                                    type="text" name="cost_category" value={formData.cost_category} onChange={onChange}
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                             </div>
                        </div>

                        {/* Cost Center */}
                         <div className="grid grid-cols-12 gap-6 items-center">
                             <label className="col-span-3 text-sm font-medium text-gray-600 text-right">Cost Center</label>
                             <div className="col-span-7">
                                <input 
                                    type="text" name="cost_center" value={formData.cost_center} onChange={onChange}
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                             </div>
                        </div>

                        {/* Group */}
                        <div className="grid grid-cols-12 gap-6 items-center">
                             <label className="col-span-3 text-sm font-medium text-gray-600 text-right">Group</label>
                             <div className="col-span-7">
                                <Combobox 
                                    name="group" 
                                    value={formData.group} 
                                    onChange={onChange} 
                                    options={groupOptions}
                                    placeholder="Search or Type New Group"
                                    position="top"
                                    className="w-full h-9 border border-gray-300 rounded-md px-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                             </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};
