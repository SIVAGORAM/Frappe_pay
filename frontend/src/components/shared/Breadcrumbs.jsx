import React from 'react';

export const Breadcrumbs = ({ items }) => {
    const pathItems = items.slice(0, -1);
    const title = items[items.length - 1];

    return (
        <div className="px-5 py-3 bg-white border-b">
            {/* Breadcrumb Path */}
            <div className="text-[11px] text-gray-500 mb-1">
                {pathItems.map((item, index) => (
                    <span key={index}>
                        <span className="hover:underline cursor-pointer text-[#008EC0]">{item}</span>
                        <span className="mx-1 text-gray-300">&gt;</span>
                    </span>
                ))}
            </div>
            {/* Main Page Title */}
            <h1 className="text-xl font-bold text-gray-700">{title}</h1>
        </div>
    );
};
