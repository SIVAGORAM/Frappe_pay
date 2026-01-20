
import React, { useState } from 'react';
import { Plus, Save, X, Trash } from 'lucide-react';
import { TextInput } from '../../../components/ui/Input/TextInput';
import { TextArea } from '../../../components/ui/Input/TextArea';
import { Button } from '../../../components/ui/Button/Button';

export const CompanyForm = ({ formData, onChange, onSave, onNew, onDelete, isNewRecord }) => {
    const [activeTab, setActiveTab] = useState('Overview');
    const tabs = ['Overview', 'Address', 'Settings'];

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
                            <div className="space-y-1">
                                <TextInput 
                                    label="Company Name"
                                    name="company_name" 
                                    value={formData.company_name} 
                                    onChange={onChange}
                                />
                                <TextInput 
                                    label="Description"
                                    name="description" 
                                    value={formData.description} 
                                    onChange={onChange}
                                />
                            </div>
                        )}

                        {activeTab === 'Address' && (
                            <div className="space-y-1">
                                <TextInput 
                                    label="Location"
                                    name="location" 
                                    value={formData.location} 
                                    onChange={onChange}
                                />
                                <TextArea 
                                    label="Address" 
                                    name="address" 
                                    value={formData.address} 
                                    onChange={onChange}
                                />
                            </div>
                        )}

                        {activeTab === 'Settings' && (
                            <div className="text-center text-gray-400 py-10 italic">
                                No additional settings configured.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
