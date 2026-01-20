import React from 'react';
import { Link } from 'react-router-dom';

export const TabBar = ({ tabs, activeTab }) => {
    return (
        <div className="bg-white border-b border-gray-200 px-6 sticky top-0 z-10">
            <div className="flex gap-6 overflow-x-auto hide-scrollbar">
                {tabs.map(tab => {
                    const isActive = tab === activeTab;
                    return (
                        <div 
                            key={tab} 
                            className={`
                                py-3 text-sm font-medium cursor-pointer transition-all whitespace-nowrap border-b-2
                                ${isActive
                                    ? 'text-[#008ec0] border-[#008ec0]' 
                                    : 'text-gray-500 border-transparent hover:text-gray-800 hover:border-gray-300'}
                            `}
                        >
                            {tab}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
