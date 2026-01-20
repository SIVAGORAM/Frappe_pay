import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const modules = [
        "My Page", "Company", "Customers", "Suppliers", "Inventory", 
        "Maintenance", "Tasks", "HR Admin", "Payroll", "Financials"
    ];

    const [activeDropdown, setActiveDropdown] = React.useState(null);
    const [activeSubDropdown, setActiveSubDropdown] = React.useState(null);

    const sitemap = {
        "Company": {
            "Administration": [
                "Company", "Stores", "Branch", "User Role", "Users", 
                "User Permissions", "Preferences", "Transaction Prefereces", 
                "Transaction Month Locks", "Email Engine", "Header Footers", 
                "Import", "ExpenseJournals Import", "Reservation Import"
            ],
            "Financial": [],
            "Inventory": [],
            "Sales": [],
            "Payroll": [],
            "Property": [],
            "Fixed Assets": [],
            "Maintenance": []
        },
        "HR Admin": {
            "Leaves": ["Sick Sheet", "Sick Types", "Leave Types", "Holidays"],
            "Employee": ["Documents", "Notes", "WeekOffs"]
        }
    };

    const handleModuleClick = (mod) => {
        if (sitemap[mod]) {
            setActiveDropdown(activeDropdown === mod ? null : mod);
            setActiveSubDropdown(null);
        } else {
            setActiveDropdown(null);
        }
    };

    const handlePageClick = (page) => {
        // Simple slugify: "Sick Sheet" -> "/sick-sheet"
        const route = "/" + page.toLowerCase().replace(/\s+/g, '-');
        navigate(route);
    };

    return (
        <div className="h-full w-[280px] bg-[#008ec0] flex flex-col text-[14px] text-white font-medium relative shadow-xl z-30 font-sans transition-all duration-300">
            {/* Modules List */}
            <div className="flex-1 overflow-y-auto py-3 custom-scrollbar">
                <div className="flex flex-col w-full space-y-0.5"> 
                {modules.map(mod => (
                    <div key={mod} className="w-full flex-shrink-0 px-2">
                        <div
                            onClick={() => handleModuleClick(mod)}
                            className={`
                                flex items-center justify-between px-3 py-2.5 cursor-pointer select-none rounded-md
                                ${(mod === 'Company' || activeDropdown === mod) ? 'bg-black/20 text-white shadow-inner' : 'hover:bg-black/10 text-white/95 hover:text-white'}
                                transition-all duration-200 group
                            `}
                        >
                            {/* Left Side: Icon + Text (Flexible) */}
                            <div className="flex items-center gap-3 flex-1 min-w-0 overflow-hidden">
                                 {/* Icon Placeholder */}
                                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-80 group-hover:opacity-100 ${(mod === 'Company' || activeDropdown === mod) ? 'bg-white' : 'bg-white/60'}`}></span>
                                <span className="truncate" title={mod}>{mod}</span> 
                            </div>
                            
                            {/* Right Side: Arrow (Fixed) */}
                            {sitemap[mod] && (
                                <span className={`text-[10px] text-white/70 transition-transform duration-200 flex-shrink-0 ml-2 ${(activeDropdown === mod) ? 'rotate-180' : ''}`}>▼</span>
                            )}
                        </div>

                        {/* Dropdown / Submenu (Accordion) */}
                        {activeDropdown === mod && sitemap[mod] && (
                            <div className="bg-black/10 w-full mt-1 rounded-md overflow-hidden pb-1">
                                {Object.keys(sitemap[mod]).map(section => (
                                    <div key={section} className="w-full">
                                        <div
                                            className="px-4 py-2 hover:bg-white/5 cursor-pointer text-white/90 hover:text-white flex justify-between items-center text-[13px] transition-colors select-none"
                                            onClick={() => setActiveSubDropdown(activeSubDropdown === section ? null : section)}
                                        >
                                            <span className="truncate flex-1 min-w-0 pr-2" title={section}>{section}</span>
                                            {sitemap[mod][section] && sitemap[mod][section].length > 0 && (
                                               <span className={`text-[9px] text-white/60 transform transition-transform duration-200 flex-shrink-0 ${activeSubDropdown === section ? 'rotate-90' : ''}`}>›</span>
                                            )}
                                        </div>

                                        {/* Nested Pages */}
                                        {activeSubDropdown === section && sitemap[mod][section] && (
                                            <div className="bg-black/10 space-y-px">
                                                {sitemap[mod][section].map(page => (
                                                    <div
                                                        key={page}
                                                        onClick={() => handlePageClick(page)}
                                                        className="pl-8 pr-4 py-1.5 hover:bg-white/10 hover:text-white cursor-pointer text-white/80 text-[12px] transition-colors truncate"
                                                        title={page}
                                                    >
                                                        {page}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                </div>
            </div>

            {/* Footer / Quick Links */}
            <div className="flex-none p-4 mt-auto border-t border-white/10 bg-black/10">
                 <div className="text-[10px] text-white/60 mb-3 font-bold uppercase tracking-wider px-2">Quick Access</div>
                 <div className="flex flex-col gap-1">
                    <Link to="/company" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white/10 transition-colors text-white/90 text-[13px]">
                         <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0"></span>
                         <span className="truncate">Company UI</span>
                    </Link>
                    <Link to="/setup" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white/10 transition-colors text-white/90 text-[13px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0"></span>
                        <span className="truncate">Setup UI</span>
                    </Link>
                 </div>
            </div>
        </div>
    );
};
