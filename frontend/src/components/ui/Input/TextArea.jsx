import React from 'react';

export const TextArea = ({ label, name, value, onChange, placeholder, required = false, rows = 4, className = '' }) => {
    return (
        <div className="form-group items-start">
            <div className="form-label pt-1">
                {label} {required && <span className="text-red-500">*</span>}
            </div>
            <div className="form-separator pt-1">:</div>
            <div className="form-control-container">
                <textarea
                    name={name}
                    value={value || ''}
                    onChange={onChange}
                    placeholder={placeholder}
                    rows={rows}
                    className={`input-field h-auto py-1 ${className}`}
                />
            </div>
        </div>
    );
};
