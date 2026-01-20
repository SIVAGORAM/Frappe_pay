import React from 'react';

export const TextInput = ({ label, name, value, onChange, placeholder, required = false, className = '' }) => {
    return (
        <div className="form-group">
            <div className="form-label">
                {label} {required && <span className="text-red-500">*</span>}
            </div>
            <div className="form-separator">:</div>
            <div className="form-control-container">
                <input
                    type="text"
                    name={name}
                    value={value || ''}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`input-field ${className}`}
                />
            </div>
        </div>
    );
};
