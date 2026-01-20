
import React, { useState } from 'react';
import { Plus, Save, Trash } from 'lucide-react';
import { TextInput } from '../../../components/ui/Input/TextInput';
import { TextArea } from '../../../components/ui/Input/TextArea';
import { Button } from '../../../components/ui/Button/Button';

export const DesignationForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    // Designation has fewer fields, so maybe just one tab or still keep the structure
    const [activeTab, setActiveTab] = useState('Overview');
    const tabs = ['Overview', 'Details'];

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
                    <div className="flex border-b border-gray-200 mb-6">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`
                                    px-6 py-3 text-sm font-medium border-b-2 transition-colors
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
                                    <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Active?</label>
                                    <select 
                                        name="active_" // Note: trailing underscore from JSON
                                        value={formData.active_} 
                                        onChange={onChange}
                                        className="w-full p-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-primary transition-colors bg-white appearance-none"
                                    >
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Details' && (
                            <div className="space-y-4">
                                <TextArea 
                                    label="Job Description"
                                    name="job_description" 
                                    value={formData.job_description} 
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
