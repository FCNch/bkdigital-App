
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { ContentGrid } from './components/ContentGrid';
import { PlayerModal } from './components/PlayerModal';
import { TabButton } from './components/TabButton';
import { JellyfinService } from './services/jellyfinService';
import type { ContentItem, ContentCategory, MovieSubCategory, WebSeriesSubCategory } from './types';
import { MOVIE_SUB_CATEGORIES, WEB_SERIES_SUB_CATEGORIES } from './constants';

const App: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<ContentCategory>('Movies');
    const [activeSubCategory, setActiveSubCategory] = useState<string>(MOVIE_SUB_CATEGORIES[0]);
    const [content, setContent] = useState<ContentItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

    const fetchContent = useCallback(async () => {
        setIsLoading(true);
        try {
            let data: ContentItem[] = [];
            switch (activeCategory) {
                case 'Movies':
                    data = await JellyfinService.getMovies(activeSubCategory as MovieSubCategory);
                    break;
                case 'Web Series':
                    data = await JellyfinService.getWebSeries(activeSubCategory as WebSeriesSubCategory);
                    break;
                case 'Live TV':
                    data = await JellyfinService.getLiveTvChannels();
                    break;
                default:
                    data = [];
            }
            setContent(data);
        } catch (error) {
            console.error("Failed to fetch content:", error);
            setContent([]);
        } finally {
            setIsLoading(false);
        }
    }, [activeCategory, activeSubCategory]);

    useEffect(() => {
        fetchContent();
    }, [fetchContent]);

    const handleCategoryChange = (category: ContentCategory) => {
        setActiveCategory(category);
        if (category === 'Movies') setActiveSubCategory(MOVIE_SUB_CATEGORIES[0]);
        else if (category === 'Web Series') setActiveSubCategory(WEB_SERIES_SUB_CATEGORIES[0]);
        else setActiveSubCategory('');
    };
    
    const renderSubCategoryTabs = () => {
        let tabs: string[] = [];
        if (activeCategory === 'Movies') tabs = MOVIE_SUB_CATEGORIES;
        if (activeCategory === 'Web Series') tabs = WEB_SERIES_SUB_CATEGORIES;

        if(tabs.length === 0) return null;

        return (
            <div className="flex items-center space-x-2 md:space-x-4 px-4 md:px-8 mb-6 overflow-x-auto pb-2">
                {tabs.map(tab => (
                    <TabButton
                        key={tab}
                        label={tab}
                        isActive={activeSubCategory === tab}
                        onClick={() => setActiveSubCategory(tab)}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="flex h-screen bg-gray-900 font-sans">
            <Sidebar activeCategory={activeCategory} onCategoryChange={handleCategoryChange} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
                <main className="flex-1 overflow-y-auto">
                    <div className="py-6">
                        {renderSubCategoryTabs()}
                        <ContentGrid
                            title={`${activeSubCategory} ${activeCategory}`}
                            items={content}
                            isLoading={isLoading}
                            onItemClick={setSelectedContent}
                        />
                    </div>
                </main>
                <Footer />
            </div>
            {selectedContent && (
                <PlayerModal
                    item={selectedContent}
                    onClose={() => setSelectedContent(null)}
                />
            )}
        </div>
    );
};

export default App;
