
import React from 'react';

interface TabButtonProps {
    label: string;
    isActive: boolean;
    onClick: () => void;
}

export const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 ${
                isActive
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
        >
            {label}
        </button>
    );
};
