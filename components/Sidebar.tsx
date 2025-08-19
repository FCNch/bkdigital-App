
import React from 'react';
import type { ContentCategory } from '../types';
import { FilmIcon, TvIcon, WifiIcon, XIcon } from './icons/Icons';

interface SidebarProps {
    activeCategory: ContentCategory;
    onCategoryChange: (category: ContentCategory) => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: ContentCategory;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`flex items-center w-full px-4 py-3 text-left transition-all duration-200 ease-in-out rounded-lg ${
                isActive
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
        >
            <div className="mr-4">{icon}</div>
            <span className="font-medium">{label}</span>
        </button>
    );
};


export const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onCategoryChange, isOpen, setIsOpen }) => {
    const navItems: { label: ContentCategory; icon: React.ReactNode }[] = [
        { label: 'Movies', icon: <FilmIcon className="h-6 w-6" /> },
        { label: 'Web Series', icon: <TvIcon className="h-6 w-6" /> },
        { label: 'Live TV', icon: <WifiIcon className="h-6 w-6" /> },
    ];

    return (
        <>
        <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>
        <aside className={`absolute lg:relative z-50 flex-shrink-0 w-64 bg-gray-800/50 backdrop-blur-xl h-full flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700/50 lg:hidden">
                <span className="text-white font-bold text-lg">Menu</span>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                    <XIcon className="h-6 w-6"/>
                </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                {navItems.map(item => (
                    <NavItem
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                        isActive={activeCategory === item.label}
                        onClick={() => {
                            onCategoryChange(item.label)
                            setIsOpen(false);
                        }}
                    />
                ))}
            </nav>
            <div className="px-4 py-4 mt-auto">
                <div className="p-4 rounded-lg bg-gray-700/50 text-center">
                    <h4 className="font-semibold text-white">Upgrade to Premium</h4>
                    <p className="text-sm text-gray-400 mt-1">Get access to exclusive content and features.</p>
                    <button className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                        Upgrade
                    </button>
                </div>
            </div>
        </aside>
        </>
    );
};
