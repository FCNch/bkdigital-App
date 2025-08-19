
import React from 'react';
import type { ContentItem } from '../types';
import { PlayIcon } from './icons/Icons';

interface MovieCardProps {
    item: ContentItem;
    onClick: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ item, onClick }) => {
    return (
        <div 
            className="group relative rounded-lg overflow-hidden cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:z-10 shadow-lg hover:shadow-purple-500/30"
            onClick={onClick}
        >
            <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover aspect-[2/3]" 
                loading="lazy"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                        <PlayIcon className="h-8 w-8 text-white" />
                    </div>
                </div>
                <h3 className="font-bold text-white text-base leading-tight truncate">{item.title}</h3>
                <p className="text-xs text-gray-300">{item.year} &bull; {item.studio}</p>
            </div>
        </div>
    );
};
