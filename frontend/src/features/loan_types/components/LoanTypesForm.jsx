
import React, { useState } from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const LoanTypesForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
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

                    <h2 className="text-xl font-bold mb-6 text-center text-[#444]">Loan Type Setup</h2>

                    <div className="space-y-3">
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
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Max Amount</div>
                            <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <input 
                                    type="number" name="maxamount" value={formData.maxamount} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Percentage (%)</div>
                            <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <input 
                                    type="number" name="percentage" value={formData.percentage} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">For (Months)</div>
                            <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <input 
                                    type="number" name="for" value={formData.for} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                />
                            </div>
                        </div>
                        
                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Is Third Party?</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="is_thirdparty" value={formData.is_thirdparty} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
