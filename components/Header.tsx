
import React from 'react';
import { SearchIcon, BellIcon, UserCircleIcon, MenuIcon } from './icons/Icons';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="sticky top-0 z-40 bg-gray-900/70 backdrop-blur-md shadow-lg">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-4">
                         <button onClick={onMenuClick} className="lg:hidden text-gray-400 hover:text-white transition-colors">
                            <MenuIcon className="h-6 w-6" />
                        </button>
                        <div className="flex items-center text-white text-2xl font-bold">
                            <svg className="w-8 h-8 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            <span>Streamverse</span>
                        </div>
                    </div>

                    <div className="hidden md:flex flex-1 max-w-lg mx-4">
                        <div className="relative w-full">
                            <input
                                type="text"
                                placeholder="Search for movies, web series..."
                                className="w-full bg-gray-800 border border-gray-700 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon className="h-5 w-5 text-gray-400" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800">
                           <BellIcon className="h-6 w-6" />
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
