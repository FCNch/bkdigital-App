import React, { useEffect, useRef } from 'react';
import type { ContentItem } from '../types';
import { XIcon, StarIcon } from './icons/Icons';
import { JELLYFIN_SERVER, JELLYFIN_API_KEY } from '../constants';

// Declare Playerjs for TypeScript since it's loaded from a script tag
declare const Playerjs: any;

interface PlayerModalProps {
    item: ContentItem;
    onClose: () => void;
}

export const PlayerModal: React.FC<PlayerModalProps> = ({ item, onClose }) => {
    const playerRef = useRef<any>(null);

    // Effect for initializing and destroying the player
    useEffect(() => {
        if (item && typeof Playerjs !== 'undefined') {
            let videoUrl = '';

            if (item.type === 'live-tv') {
                // For Live TV, the ID is the direct stream URL from the M3U playlist
                videoUrl = item.id;
            } else if (item.type === 'movie' || item.type === 'web-series') {
                // For Jellyfin items, construct the streaming URL
                videoUrl = `${JELLYFIN_SERVER}/Videos/${item.id}/stream?api_key=${JELLYFIN_API_KEY}`;
            }
            
            // Destroy previous instance if it exists
            if (playerRef.current) {
                playerRef.current.destroy();
            }
            
            if (videoUrl) {
                 playerRef.current = new Playerjs({
                    id: 'stream-player',
                    file: videoUrl,
                    autoplay: true,
                    fluid: true,
                });
            }

        } else {
            console.error('Player.js is not loaded or item is missing.');
        }

        // Cleanup: destroy player instance on component unmount
        return () => {
            if (playerRef.current) {
                playerRef.current.destroy();
                playerRef.current = null;
            }
        };
    }, [item]); // Re-run this effect if the content item changes

    // Effect for handling the 'Escape' key to close the modal
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => {
            window.removeEventListener('keydown', handleEsc);
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="relative w-full max-w-4xl bg-gray-800 rounded-lg shadow-2xl overflow-hidden animate-zoom-in">
                <div className="aspect-video bg-black">
                     <div id="stream-player" className="w-full h-full"></div>
                </div>
                <div className="p-6">
                    <h3 className="text-3xl font-bold text-white mb-2">{item.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-400 mb-4">
                        <span>{item.year}</span>
                        {item.rating && (
                            <div className="flex items-center">
                                <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
                                <span>{item.rating}</span>
                            </div>
                        )}
                        <span className="capitalize">{item.type.replace('-', ' ')}</span>
                        <span>{item.studio}</span>
                    </div>
                    <p className="text-gray-300 leading-relaxed max-h-24 overflow-y-auto">{item.description}</p>
                </div>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-900/50 rounded-full p-2 transition-colors z-10"
                    aria-label="Close player"
                >
                    <XIcon className="w-6 h-6" />
                </button>
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 0.2s ease-out forwards;
                }
                @keyframes zoom-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-zoom-in {
                    animation: zoom-in 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
};