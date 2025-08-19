
import React from 'react';
import type { ContentItem } from '../types';
import { MovieCard } from './MovieCard';

interface ContentGridProps {
    title: string;
    items: ContentItem[];
    isLoading: boolean;
    onItemClick: (item: ContentItem) => void;
}

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse">
        <div className="bg-gray-700 rounded-lg aspect-[2/3]"></div>
        <div className="h-4 bg-gray-700 rounded mt-2 w-3/4"></div>
        <div className="h-3 bg-gray-700 rounded mt-1 w-1/2"></div>
    </div>
);

export const ContentGrid: React.FC<ContentGridProps> = ({ title, items, isLoading, onItemClick }) => {
    return (
        <div className="px-4 md:px-8">
            <h2 className="text-2xl font-bold text-white mb-4 capitalize">{title}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4 md:gap-6">
                {isLoading 
                    ? Array.from({ length: 14 }).map((_, index) => <LoadingSkeleton key={index} />)
                    : items.map(item => <MovieCard key={item.id} item={item} onClick={() => onItemClick(item)} />)
                }
            </div>
        </div>
    );
};
