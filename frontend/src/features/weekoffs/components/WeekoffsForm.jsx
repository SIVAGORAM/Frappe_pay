
import React, { useState } from 'react';
import { Plus, Save, Trash } from 'lucide-react';

export const WeekoffsForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    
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

                    <h2 className="text-xl font-bold mb-6 text-center text-[#444]">Weekoff Setup</h2>

                    <div className="space-y-3">
                         <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Weekoff Day</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="weekoff" value={formData.weekoff} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Monday">Monday</option>
                                    <option value="Tuesday">Tuesday</option>
                                    <option value="Wednesday">Wednesday</option>
                                    <option value="Thursday">Thursday</option>
                                    <option value="Friday">Friday</option>
                                    <option value="Saturday">Saturday</option>
                                    <option value="Sunday">Sunday</option>
                                </select>
                            </div>
                        </div>
                        
                         <div className="flex items-center">
                            <div className="w-[150px] text-left text-[13px] font-semibold text-[#444]">Type</div>
                             <div className="w-[20px] text-center font-bold text-[#888]">:</div>
                            <div className="flex-1">
                                <select 
                                    name="day" value={formData.day} onChange={onChange}
                                    className="w-full h-[30px] border border-[#ccc] rounded px-2 text-[13px] focus:border-[#66afe9] focus:outline-none focus:shadow-[0_0_8px_rgba(102,175,233,0.6)]"
                                >
                                    <option value="Day">Day</option>
                                    <option value="AM">AM</option>
                                    <option value="PM">PM</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
