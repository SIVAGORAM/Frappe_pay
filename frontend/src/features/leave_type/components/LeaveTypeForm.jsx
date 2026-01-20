
import React, { useState } from 'react';
import { Plus, Save, Trash } from 'lucide-react';
import { TextInput } from '../../../components/ui/Input/TextInput';
import { Button } from '../../../components/ui/Button/Button';

export const LeaveTypeForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    const [activeTab, setActiveTab] = useState('Overview');
    const tabs = ['Overview', 'Applicability', 'Accrual & Cycle', 'Conditions', 'Finance'];

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto">
                    
                    {/* Toolbar */}
                    <div className="flex justify-end gap-2 mb-6">
                        <Button onClick={onNew} variant="secondary" size="sm" icon={Plus}>New</Button>
                        <Button onClick={onDelete} variant="danger" size="sm" icon={Trash} disabled={isNewRecord}>Delete</Button>
                        <Button onClick={onSave} variant="primary" size="sm" icon={Save}>Save</Button>
                    </div>

                    {/* Internal Tabs */}
                    <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`
                                    px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
                                    ${activeTab === tab 
                                        ? 'border-primary text-primary' 
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                                `}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Form Fields */}
                    <div className="mt-4">
                        {activeTab === 'Overview' && (
                            <div className="space-y-4">
                                <TextInput 
                                    label="Name"
                                    name="name1" 
                                    value={formData.name1} 
                                    onChange={onChange}
                                />
                                <TextInput 
                                    label="Description"
                                    name="description" 
                                    value={formData.description} 
                                    onChange={onChange}
                                />
                                
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Leave Type</label>
                                    <select 
                                        name="leave_type" 
                                        value={formData.leave_type} 
                                        onChange={onChange}
                                        className="w-full p-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-primary transition-colors bg-white appearance-none"
                                    >
                                        <option value="UserDefined">UserDefined</option>
                                    </select>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Color Code</label>
                                    <input 
                                        type="color" 
                                        name="color_code" 
                                        value={formData.color_code || '#000000'} 
                                        onChange={onChange}
                                        className="h-10 w-full p-1 border border-gray-200 rounded"
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Paid Leave?</label>
                                    <select 
                                        name="paid_leave" 
                                        value={formData.paid_leave} 
                                        onChange={onChange}
                                        className="w-full p-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-primary transition-colors bg-white appearance-none"
                                    >
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Applicability' && (
                            <div className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Gender</label>
                                    <select 
                                        name="gender" 
                                        value={formData.gender} 
                                        onChange={onChange}
                                        className="w-full p-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-primary transition-colors bg-white appearance-none"
                                    >
                                        <option value="Both">Both</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>
                                
                                {/* Checks */}
                                <div className="space-y-2 pt-4">
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" name="specified_time" checked={formData.specified_time === 1 || formData.specified_time === true} onChange={(e) => onChange({target: {name: 'specified_time', value: e.target.checked ? 1 : 0}})} />
                                        <span className="text-sm">Specified Time</span>
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" name="unspecified_time" checked={formData.unspecified_time === 1 || formData.unspecified_time === true} onChange={(e) => onChange({target: {name: 'unspecified_time', value: e.target.checked ? 1 : 0}})} />
                                        <span className="text-sm">UnSpecified Time</span>
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" name="specified_task" checked={formData.specified_task === 1 || formData.specified_task === true} onChange={(e) => onChange({target: {name: 'specified_task', value: e.target.checked ? 1 : 0}})} />
                                        <span className="text-sm">Specified Task</span>
                                    </label>
                                </div>
                            </div>
                        )}
                        
                        {activeTab === 'Accrual & Cycle' && (
                            <div className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Auto Monthly Accrual</label>
                                    <select name="auto_monthly_accrual" value={formData.auto_monthly_accrual} onChange={onChange} className="w-full p-2 border border-gray-200 rounded text-sm">
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Leave Cycle (Month)</label>
                                    <select name="leave_cyclemonth" value={formData.leave_cyclemonth} onChange={onChange} className="w-full p-2 border border-gray-200 rounded text-sm">
                                        <option value="">Select...</option>
                                        <option value="12">12</option>
                                        <option value="24">24</option>
                                        <option value="36">36</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">First Leave Cycle Start Date</label>
                                    <select name="first_leave_cycle_start_date" value={formData.first_leave_cycle_start_date} onChange={onChange} className="w-full p-2 border border-gray-200 rounded text-sm">
                                        <option value="DOJ or Next Date Of Previous LC's End Date">DOJ or Next Date Of Previous LC's End Date</option>
                                        <option value="Date Of Join">Date Of Join</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Conditions' && (
                            <div className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Is Carry Forward?</label>
                                    <select name="is_carry_forward" value={formData.is_carry_forward} onChange={onChange} className="w-full p-2 border border-gray-200 rounded text-sm">
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Allows Negative?</label>
                                    <select name="allows_negative" value={formData.allows_negative} onChange={onChange} className="w-full p-2 border border-gray-200 rounded text-sm">
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                                
                                <div className="pt-4">
                                    <h4 className="text-sm font-semibold mb-2">Avail (Exclude Days)</h4>
                                    <div className="grid grid-cols-4 gap-2">
                                        {['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map(day => (
                                            <label key={day} className="flex items-center gap-2">
                                                <input 
                                                    type="checkbox" 
                                                    name={day} 
                                                    checked={formData[day] === 1 || formData[day] === true}
                                                    onChange={(e) => onChange({target: {name: day, value: e.target.checked ? 1 : 0}})}
                                                />
                                                <span className="text-sm capitalize">{day}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Finance' && (
                            <div className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Leave Advance</label>
                                    <select name="leave_advance" value={formData.leave_advance} onChange={onChange} className="w-full p-2 border border-gray-200 rounded text-sm">
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Leave Allowance</label>
                                    <select name="leave_allowance" value={formData.leave_allowance} onChange={onChange} className="w-full p-2 border border-gray-200 rounded text-sm">
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                                <TextInput 
                                    label="Allowance Amount"
                                    name="leave_allowance_amount" 
                                    value={formData.leave_allowance_amount} 
                                    onChange={onChange}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
