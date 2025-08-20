import React from 'react';
import { mainCategories } from '../constants';
import { XIcon } from './icons/Icons';

interface SidebarProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    activeCategory: string;
    onCategoryChange: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen, activeCategory, onCategoryChange }) => {
    return (
        <aside className={`absolute lg:relative z-50 flex-shrink-0 w-64 bg-gray-800/50 backdrop-blur-xl h-full flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700/50 lg:hidden">
                <span className="text-white font-bold text-lg">Menu</span>
                <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-white">
                    <XIcon />
                </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                {mainCategories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => onCategoryChange(cat.id)}
                        className={`flex items-center w-full px-4 py-3 text-left transition-all duration-200 ease-in-out rounded-lg ${activeCategory === cat.id ? 'bg-purple-600 text-white shadow-lg shadow-main/30' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
                    >
                        <cat.icon className="mr-4 h-6 w-6" />
                        <span className="font-medium">{cat.name}</span>
                    </button>
                ))}
            </nav>
            <div className="px-4 py-4 mt-auto">
                <div className="p-4 rounded-lg bg-gray-700/50 text-center">
                    <h4 className="font-semibold text-white">Upgrade to Premium</h4>
                    <p className="text-sm text-gray-400 mt-1">Get access to exclusive content and features.</p>
                    <button className="mt-3 w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                        Upgrade
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
