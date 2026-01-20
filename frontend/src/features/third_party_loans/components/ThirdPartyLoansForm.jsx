import React from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const ThirdPartyLoansForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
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

                    {/* Form Fields */}
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Code</div>
                            <input 
                                type="text" 
                                name="code" 
                                value={formData.code} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Name</div>
                            <input 
                                type="text" 
                                name="name1" 
                                value={formData.name1} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Address</div>
                            <textarea 
                                name="address" 
                                value={formData.address} 
                                onChange={onChange}
                                className="flex-1 p-1 h-20 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors resize-none"
                            />
                        </div>
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Contact Person</div>
                            <input 
                                type="text" 
                                name="contact_person" 
                                value={formData.contact_person} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Email Id</div>
                            <input 
                                type="text" 
                                name="email_id" 
                                value={formData.email_id} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                        <div className="flex items-center">
                            <div className="w-[150px] text-[13px] text-[#333]">Phone No</div>
                            <input 
                                type="text" 
                                name="phone_no" 
                                value={formData.phone_no} 
                                onChange={onChange}
                                className="flex-1 p-1 h-8 max-w-sm border border-[#ddd] rounded text-[13px] focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
