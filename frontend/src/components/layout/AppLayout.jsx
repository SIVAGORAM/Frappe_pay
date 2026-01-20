import React from 'react';
import { Header } from './Header';
import { Navbar } from './Navbar';

export const AppLayout = ({ children }) => {
    return (
        <div className="h-screen flex flex-col font-sans text-gray-800 bg-white overflow-hidden">
            {/* 1. Header takes full width at top */}
            <div className="flex-none z-20">
                <Header />
            </div>

            {/* 2. Main Flex Container for Sidebar + Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Navbar becomes Sidebar on the left */}
                <div className="flex-none bg-[#0077B5] z-10">
                    <Navbar />
                </div>
                
                {/* Content Area takes remaining space */}
                <div className="flex-1 flex flex-col relative overflow-hidden">
                   <div className="flex-1 overflow-auto bg-gray-50 h-full">
                        {children}
                   </div>
                </div>
            </div>
        </div>
    );
};
