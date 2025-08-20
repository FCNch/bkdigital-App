import React, { useEffect, useRef } from 'react';
import { ContentItem } from '../types';
import { getEpisodes } from '../services/jellyfinService';
import { XIcon } from './icons/Icons';

declare global {
    interface Window {
        Playerjs: any;
    }
}

interface PlayerModalProps {
    item: ContentItem;
    onClose: () => void;
}

const PlayerModal: React.FC<PlayerModalProps> = ({ item, onClose }) => {
    const playerInstanceRef = useRef<any>(null);

    useEffect(() => {
        let playerConfig: any = {
            id: 'player-container',
            autoplay: true,
            fluid: true,
            speed: [0.5, 1, 1.5, 2]
        };

        const setupPlayer = async () => {
            if (item.type === 'movie' && item.stream) {
                playerConfig.file = item.stream;
            } else if (item.type === 'series') {
                const episodes = await getEpisodes(item.id);
                if (episodes.length > 0) {
                    const playlist = [{
                        title: item.title,
                        poster: item.poster,
                        folder: episodes.map(ep => ({ title: ep.title, file: ep.stream }))
                    }];
                    playerConfig.file = playlist;
                    playerConfig.autonext = true;
                } else {
                    const container = document.getElementById('player-container');
                    if (container) {
                        container.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-400">No episodes found.</div>';
                    }
                    return;
                }
            } else {
                return; // Don't initialize player if no streamable content
            }
            
            if (playerInstanceRef.current) {
                playerInstanceRef.current.destroy();
            }
            playerInstanceRef.current = new window.Playerjs(playerConfig);
        };

        setupPlayer();

        return () => {
            if (playerInstanceRef.current) {
                playerInstanceRef.current.destroy();
            }
        };
    }, [item]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 fade-in" onClick={onClose}>
            <div className="relative w-full max-w-4xl bg-gray-800 rounded-lg shadow-2xl overflow-hidden zoom-in" onClick={e => e.stopPropagation()}>
                <div id="player-container" className="aspect-video bg-black"></div>
                <div className="p-6">
                    <h3 className="text-3xl font-bold text-white mb-2">{item.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-400 mb-4">
                        {item.year && <span>{item.year}</span>}
                        {item.type && <span className="capitalize">{item.type.replace('-', ' ')}</span>}
                        {item.studio && <span>{item.studio}</span>}
                    </div>
                    <p className="text-gray-300 leading-relaxed max-h-24 overflow-y-auto">{item.overview}</p>
                </div>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-900/50 rounded-full p-2 transition-colors z-10" aria-label="Close player">
                    <XIcon />
                </button>
            </div>
        </div>
    );
};

export default PlayerModal;
