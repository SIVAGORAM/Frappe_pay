import React from 'react';

export const Button = ({ 
    children, 
    onClick, 
    variant = 'primary', 
    size = 'md', 
    className = '', 
    disabled = false,
    type = 'button',
    icon: Icon 
}) => {
    
    // Global class mappings
    const variants = {
        primary: "btn-primary",
        secondary: "btn-secondary",
        danger: "btn-danger",
        ghost: "btn-ghost",
        toolbar: "btn-toolbar",
    };

    const sizes = {
        sm: "btn-sm",
        md: "btn-md",
        lg: "text-base px-4 py-2", // We haven't defined btn-lg yet, fallback
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                btn
                ${variants[variant] || variants.primary}
                ${sizes[size] || sizes.md}
                ${className}
            `}
        >
            {Icon && <Icon size={size === 'sm' ? 14 : 16} className="mr-1" />}
            {children}
        </button>
    );
};
