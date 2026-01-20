import React from 'react';
import { Search, Bell } from 'lucide-react';

export const Header = () => {
    return (
        <div className="h-[60px] bg-[#008EC0] flex items-center justify-between px-4 shadow-sm">
             {/* Left */}
             <div className="flex items-center text-white gap-3">
                <div className="font-bold text-lg">F</div>
                <span className="font-bold text-sm">Company Name</span>
                <span className="text-white/50">&gt;</span>
                <span className="text-sm">Payroll</span>
             </div>

             {/* Center */}
             <div className="relative w-96">
                <input 
                    type="text" 
                    placeholder="Search or type a command (Ctrl + G)"
                    className="w-full h-8 pl-9 rounded bg-white text-xs border-none focus:outline-none"
                    style={{boxShadow: "0 1px 2px rgba(0,0,0,0.1)"}}
                />
                <Search className="absolute left-2.5 top-2 text-gray-400 w-3.5 h-3.5" />
             </div>

             {/* Right */}
             <div className="flex items-center text-white gap-4 text-sm">
                <Bell className="w-4 h-4 cursor-pointer" />
                <div className="flex items-center gap-1 cursor-pointer font-medium text-xs">
                    Help 
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-100 text-[#008EC0] flex items-center justify-center font-bold text-xs cursor-pointer">
                    A
                </div>
             </div>
        </div>
    );
};
