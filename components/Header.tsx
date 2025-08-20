import React from 'react';
import { SearchIcon, BellIcon, UserCircleIcon, MenuIcon, LogoIcon } from './icons/Icons';

interface HeaderProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    searchQuery: string;
    onSearch: (query: string) => void;
}

const APP_NAME = "Streamverse";
const APP_LOGO = "https://fcnonline.xyz/logo/bk.png";

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen, searchQuery, onSearch }) => {
    return (
        <header className="sticky top-0 z-40 bg-gray-900/70 backdrop-blur-md shadow-lg">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-gray-400 hover:text-white transition-colors">
                            <MenuIcon />
                        </button>
                        <div className="flex items-center text-white text-2xl font-bold">
                            {APP_LOGO ? (
                                <img src={APP_LOGO} alt="Logo" className="w-8 h-8 mr-2" />
                            ) : (
                                <LogoIcon className="w-8 h-8 mr-2 text-purple-500" />
                            )}
                            <span>{APP_NAME}</span>
                        </div>
                    </div>
                    <div className="hidden md:flex flex-1 max-w-lg mx-4">
                        <div className="relative w-full">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => onSearch(e.target.value)}
                                placeholder="Search..."
                                className="w-full bg-gray-800 border border-gray-700 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 ring-purple-500 transition-all"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon className="h-5 w-5 text-gray-400" />
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800">
                            <BellIcon />
                        </button>
                        <button className="text-gray-400 hover:text-white transition-colors">
                           <UserCircleIcon className="h-8 w-8" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
