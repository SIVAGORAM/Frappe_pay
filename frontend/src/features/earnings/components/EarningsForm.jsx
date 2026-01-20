import React, { useState } from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const EarningsForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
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

                    <h2 className="text-xl font-bold mb-6 text-center text-[#444]">Earning Setup</h2>

                    {/* Form Fields */}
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
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">BIK?</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="bik" value={formData.bik} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Pay By Unit?</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="pay_by_unit" value={formData.pay_by_unit} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Taxable?</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="taxable" value={formData.taxable} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Is Fixed Earnings?</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="is_fixed_earnings" value={formData.is_fixed_earnings} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">SDL Type</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="sdl" value={formData.sdl} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Gratuity">Gratuity</option>
                                    <option value="Subsistence Allowance">Subsistence Allowance</option>
                                    <option value="Traveling Allowance">Traveling Allowance</option>
                                    <option value="Entertainment Allowance">Entertainment Allowance</option>
                                    <option value="Housing Allowance">Housing Allowance</option>
                                    <option value="Leave Pay">Leave Pay</option>
                                    <option value="Sick Pay">Sick Pay</option>
                                    <option value="payment in Lieu of Leave">payment in Lieu of Leave</option>
                                    <option value="Fees">Fees</option>
                                    <option value="Commission">Commission</option>
                                    <option value="Bonus">Bonus</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Active?</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="active" value={formData.active} onChange={onChange}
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
