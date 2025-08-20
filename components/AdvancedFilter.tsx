import React, { useState, useRef, useEffect } from 'react';
import { FilterIcon, ChevronDownIcon } from './icons/Icons';

interface AdvancedFilterProps {
    type: 'button' | 'dropdown';
    label: string;
    items?: string[];
    activeItem?: string;
    onItemChange?: (item: string) => void;
}

const AdvancedFilter: React.FC<AdvancedFilterProps> = ({ type, label, items = [], activeItem, onItemChange }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [ref]);

    if (type === 'button') {
        return (
            <div className="hidden sm:block">
                <button className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-200 ease-in-out bg-gray-700/50 text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ring-purple-500">
                    <FilterIcon className="h-4 w-4" />
                    <span>{label}</span>
                </button>
            </div>
        );
    }
    
    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-200 ease-in-out bg-gray-700/50 text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ring-purple-500"
            >
                <span>{activeItem === 'All' ? `All ${label}s` : activeItem}</span>
                <ChevronDownIcon className="w-4 h-4" />
            </button>
            {open && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 max-h-60 overflow-y-auto">
                    {items.map(item => (
                        <a
                            href="#"
                            key={item}
                            onClick={(e) => {
                                e.preventDefault();
                                if(onItemChange) onItemChange(item);
                                setOpen(false);
                            }}
                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                        >
                            {item === 'All' ? `All ${label}s` : item}
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdvancedFilter;
