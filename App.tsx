import React, { useState, useEffect, useCallback, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ContentGrid from './components/ContentGrid';
import Footer from './components/Footer';
import PlayerModal from './components/PlayerModal';
import { ContentItem } from './types';
import * as JellyfinService from './services/jellyfinService';
import TabButton from './components/TabButton';
import AdvancedFilter from './components/AdvancedFilter';
import { movieSubCategories, mainCategories } from './constants';

const App: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<string>('movies');
    const [activeSubCategory, setActiveSubCategory] = useState<string>('bangla');
    const [activeStudio, setActiveStudio] = useState<string>('All');
    const [content, setContent] = useState<ContentItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [contentTitle, setContentTitle] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState('');
    const [studios, setStudios] = useState<string[]>([]);
    const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);

    const [liveTvChannels, setLiveTvChannels] = useState<ContentItem[]>([]);
    const [activeLiveChannel, setActiveLiveChannel] = useState<ContentItem | null>(null);
    const livePlayerRef = useRef<any>(null);
    const [liveSearch, setLiveSearch] = useState('');

    useEffect(() => {
        JellyfinService.getStudios().then(setStudios);
        JellyfinService.getLiveTv().then(channels => {
            setLiveTvChannels(channels);
            if (channels.length > 0) {
                setActiveLiveChannel(channels[0]);
            }
        });
    }, []);

    const loadContent = useCallback(async () => {
        setIsLoading(true);

        if (searchQuery.trim()) {
            setContentTitle(`Search results for "${searchQuery}"`);
            const results = await JellyfinService.searchContent(searchQuery);
            setContent(results);
            setIsLoading(false);
            return;
        }

        let data: ContentItem[] = [];
        if (activeCategory === 'movies') {
            const catName = movieSubCategories.find(c => c.id === activeSubCategory)?.name || 'Movies';
            setContentTitle(`${catName} Movies`);
            data = await JellyfinService.getMovies(activeSubCategory);
        } else if (activeCategory === 'webseries') {
            setContentTitle(activeStudio === 'All' ? 'All Web Series' : `${activeStudio} Series`);
            data = await JellyfinService.getWebSeries(activeStudio);
        } else if (activeCategory === 'livetv') {
             setContentTitle("Live TV Channels");
             data = liveTvChannels; // Already loaded
        }
        setContent(data);
        setIsLoading(false);
    }, [activeCategory, activeSubCategory, activeStudio, searchQuery, liveTvChannels]);

    useEffect(() => {
        loadContent();
    }, [loadContent]);

    useEffect(() => {
        if (activeCategory === 'livetv' && activeLiveChannel) {
            if (livePlayerRef.current) {
                livePlayerRef.current.destroy();
            }
            const newPlayer = new (window as any).Playerjs({
                id: 'live-player-container',
                file: activeLiveChannel.url,
                autoplay: true,
                fluid: true,
            });
            livePlayerRef.current = newPlayer;
        }

        return () => {
            if (livePlayerRef.current) {
                livePlayerRef.current.destroy();
                livePlayerRef.current = null;
            }
        };
    }, [activeCategory, activeLiveChannel]);


    const handleCategoryChange = (catId: string) => {
        setSearchQuery('');
        setActiveCategory(catId);
        if (catId === 'movies') setActiveSubCategory('bangla');
        if (catId === 'webseries') setActiveStudio('All');
    };

    const handleSearch = (query: string) => {
        setSearchQuery(query);
        if (query.trim()) {
            setActiveCategory('search');
        } else {
            setActiveCategory('movies'); // Revert to default
        }
    };
    
    const filteredLiveTv = liveTvChannels.filter(ch => ch.name?.toLowerCase().includes(liveSearch.toLowerCase()));

    return (
        <div className="flex h-screen font-sans">
            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header 
                    sidebarOpen={sidebarOpen} 
                    setSidebarOpen={setSidebarOpen} 
                    searchQuery={searchQuery}
                    onSearch={handleSearch}
                />
                <main className="flex-1 overflow-y-auto">
                    <div className="py-6">
                         {(activeCategory === 'movies' || activeCategory === 'webseries') && (
                            <div className="flex items-center justify-between px-4 md:px-8 mb-6">
                                <div className="flex items-center space-x-2 md:space-x-4 overflow-x-auto pb-2">
                                    {activeCategory === 'movies' && movieSubCategories.map(sub => (
                                        <TabButton
                                            key={sub.id}
                                            onClick={() => setActiveSubCategory(sub.id)}
                                            isActive={activeSubCategory === sub.id}
                                        >
                                            {sub.name}
                                        </TabButton>
                                    ))}
                                    {activeCategory === 'webseries' && (
                                        <AdvancedFilter
                                            type="dropdown"
                                            label="Studio"
                                            activeItem={activeStudio}
                                            items={['All', ...studios]}
                                            onItemChange={setActiveStudio}
                                        />
                                    )}
                                </div>
                                <AdvancedFilter type="button" label="Filter" />
                            </div>
                        )}

                        {activeCategory !== 'livetv' ? (
                             <ContentGrid
                                title={contentTitle}
                                items={content}
                                isLoading={isLoading}
                                onCardClick={setSelectedItem}
                            />
                        ) : (
                            <div className="mt-8 px-4 md:px-8">
                                <div className="flex flex-col md:flex-row gap-6">
                                   <div className="md:w-3/4">
                                      <div id="live-player-container" className="aspect-video bg-black rounded-lg shadow-lg"></div>
                                   </div>
                                   <div className="md:w-1/4">
                                       <div className="bg-gray-800 rounded-lg p-4 h-[50vh] flex flex-col">
                                           <input 
                                                type="text" 
                                                value={liveSearch}
                                                onChange={(e) => setLiveSearch(e.target.value)}
                                                placeholder="Search channels..." 
                                                className="w-full bg-gray-700 border border-gray-600 text-white rounded-md py-2 px-3 mb-4 focus:outline-none focus:ring-2 ring-purple-500"
                                            />
                                           <div className="flex-1 overflow-y-auto">
                                                {filteredLiveTv.map((channel, index) => (
                                                   <button 
                                                        key={index} 
                                                        onClick={() => setActiveLiveChannel(channel)} 
                                                        className={`w-full text-left flex items-center p-2 rounded-md hover:bg-gray-700 transition-colors ${activeLiveChannel?.url === channel.url ? 'bg-purple-600 text-white' : ''}`}
                                                    >
                                                       <img src={channel.tvgLogo} alt="" className="w-10 h-10 rounded-md mr-3 object-contain bg-gray-700" onError={(e) => (e.currentTarget.style.display = 'none')} />
                                                       <span className="truncate">{channel.name}</span>
                                                   </button>
                                               ))}
                                           </div>
                                       </div>
                                   </div>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
                <Footer />
            </div>
            {selectedItem && (
                <PlayerModal
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                />
            )}
        </div>
    );
};

export default App;