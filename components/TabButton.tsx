import React from 'react';

interface TabButtonProps {
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({ onClick, isActive, children }) => {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ring-purple-500 ${isActive ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700 hover:text-white'}`}
        >
            {children}
        </button>
    );
};

export default TabButton;
