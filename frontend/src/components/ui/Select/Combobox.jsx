
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export const Combobox = ({ value, onChange, options = [], placeholder, className, name, position = 'bottom' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState(value || '');
    const wrapperRef = useRef(null);

    useEffect(() => {
        setSearchTerm(value || '');
    }, [value]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredOptions = options.filter(opt => 
        opt.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleChange = (e) => {
        const newVal = e.target.value;
        setSearchTerm(newVal);
        setIsOpen(newVal.trim().length > 0);
        onChange({ target: { name, value: newVal } });
    };

    const handleSelect = (opt) => {
        setSearchTerm(opt);
        onChange({ target: { name, value: opt } });
        setIsOpen(false);
    };

    return (
        <div className="relative w-full" ref={wrapperRef}>
            <div className="relative">
                <input
                    type="text"
                    name={name}
                    value={searchTerm}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={`${className}`} 
                    autoComplete="off"
                />
            </div>

            {isOpen && searchTerm.trim().length > 0 && filteredOptions.length > 0 && (
                <div 
                    className={`
                        absolute left-0 right-0 z-50 bg-white border border-[#ccc] rounded shadow-lg max-h-[200px] overflow-y-auto
                        ${position === 'top' ? 'bottom-full mb-1' : 'top-full mt-1'}
                    `}
                >
                    {filteredOptions.map((opt, idx) => (
                        <div
                            key={idx}
                            className="px-3 py-2 text-[13px] hover:bg-[#ebf8fc] hover:text-[#008EC0] cursor-pointer"
                            onClick={() => handleSelect(opt)}
                        >
                            {opt}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
