import React from 'react';
// import { List } from 'lucide-react';

export const Sidebar = ({ title, items, onItemClick, selectedItem, onViewAll, nameField }) => {
    return (
        <div className="w-[300px] flex flex-col border-r border-gray-200 bg-white h-full shadow-sm z-10">
            {/* Header Row */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                <div className="font-semibold text-gray-700 text-sm">
                    {title} <span className="text-gray-400 font-normal ml-1">({items.length})</span>
                </div>
                <div className="flex gap-2">
                    {onViewAll && (
                        <button 
                            onClick={onViewAll}
                            className="text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline flex items-center gap-1"
                        >
                            View All
                        </button>
                    )}
                </div>
            </div>

            {/* List Header Row - Optional, maybe remove if redundant or style better */}
            {/* <div className="px-4 py-2 bg-gray-50/30 text-[11px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                Name
            </div> */}

            {/* List Items */}
            <div className="flex-1 overflow-y-auto">
                {items.length === 0 ? (
                    <div className="p-8 text-center text-sm text-gray-400">No items found</div>
                ) : (
                    <div className="divide-y divide-gray-50">
                        {items.map((item) => (
                            <div 
                                key={item.name}
                                onClick={() => onItemClick(item)}
                                className={`
                                    group px-4 py-3 cursor-pointer transition-all duration-200 border-l-4
                                    ${selectedItem?.name === item.name 
                                        ? 'bg-blue-50 border-blue-500' 
                                        : 'hover:bg-gray-50/80 border-transparent hover:border-gray-200'}
                                `}
                            >
                                <div className={`text-sm font-medium ${selectedItem?.name === item.name ? 'text-blue-700' : 'text-gray-700 group-hover:text-gray-900'}`}>
                                    {item[nameField] || item.name1 || item.name}
                                </div>
                                {/* Optional subtile if needed */}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            {/* Footer Action - Import could go here or top */}
            <div className="p-3 border-t border-gray-100 bg-gray-50/50">
                 <button className="w-full py-1.5 text-xs font-medium text-gray-600 hover:text-gray-800 border border-gray-200 rounded-md bg-white hover:bg-gray-50 transition-colors">
                    Import Data
                 </button>
            </div>
        </div>
    );
};
