import React from 'react';

export const SelectInput = ({ label, name, value, onChange, options = [], required = false }) => {
    return (
        <div className="flex items-center mb-3">
            <div className="w-[150px] text-left">
                <label className="text-[13px] font-semibold text-[#444]">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            </div>
            <div className="w-[20px] text-center font-bold text-[#888]">:</div>
            <div className="flex-1">
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="w-full border border-gray-300 px-2 py-1 text-xs focus:border-[#008EC0] focus:ring-1 focus:ring-[#008EC0] focus:outline-none h-[28px] bg-white rounded-[2px]"
                >
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};
