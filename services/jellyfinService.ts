import { ContentItem } from '../types';

// --- MOCK DATA ---
const createMockMovies = (category: string, count: number): ContentItem[] =>
    Array.from({ length: count }, (_, i) => ({
        id: `${category}-movie-${i + 1}`,
        title: `${category.charAt(0).toUpperCase() + category.slice(1)} Movie ${i + 1}`,
        year: 2020 + (i % 5),
        poster: `https://picsum.photos/seed/${category}movie${i}/400/600`,
        overview: 'A thrilling tale of adventure and discovery in a world full of mystery. Follow our heroes as they navigate challenges and forge new destinies.',
        studio: `Studio ${String.fromCharCode(65 + (i % 4))}`,
        stream: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        type: 'movie',
    }));

const createMockWebSeries = (count: number): ContentItem[] =>
    Array.from({ length: count }, (_, i) => ({
        id: `series-${i + 1}`,
        title: `Web Series Title ${i + 1}`,
        year: 2021 + (i % 4),
        poster: `https://picsum.photos/seed/series${i}/400/600`,
        overview: `This is the overview for Web Series ${i + 1}. It follows a compelling narrative arc over several episodes, exploring deep themes and character development.`,
        studio: `Studio ${String.fromCharCode(65 + (i % 4))}`,
        type: 'series',
    }));

const createMockEpisodes = (seriesId: string, count: number): ContentItem[] =>
    Array.from({ length: count }, (_, i) => ({
        id: `${seriesId}-episode-${i + 1}`,
        title: `Episode ${i + 1}`,
        poster: `https://picsum.photos/seed/${seriesId}ep${i}/400/225`,
        stream: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        type: 'episode',
    }));

const mockLiveTvChannels: ContentItem[] = [
    { id: 'live-1', name: 'Channel One', tvgLogo: 'https://i.pravatar.cc/150?img=1', groupTitle: 'News', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', type: 'livetv', title: 'Channel One'},
    { id: 'live-2', name: 'Sports Arena', tvgLogo: 'https://i.pravatar.cc/150?img=2', groupTitle: 'Sports', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', type: 'livetv', title: 'Sports Arena' },
    { id: 'live-3', name: 'Movie Central', tvgLogo: 'https://i.pravatar.cc/150?img=3', groupTitle: 'Movies', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', type: 'livetv', title: 'Movie Central' },
    { id: 'live-4', name: 'Kids Zone', tvgLogo: 'https://i.pravatar.cc/150?img=4', groupTitle: 'Kids', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', type: 'livetv', title: 'Kids Zone' },
     { id: 'live-5', name: 'Music Hits', tvgLogo: 'https://i.pravatar.cc/150?img=5', groupTitle: 'Music', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', type: 'livetv', title: 'Music Hits' },
];

const mockStudios = ['Studio A', 'Studio B', 'Studio C', 'Studio D'];

const allMockContent = [
    ...createMockMovies('bangla', 20),
    ...createMockMovies('bollywood', 20),
    ...createMockMovies('hollywood', 20),
    ...createMockWebSeries(15),
];

// --- MOCK API FUNCTIONS ---

const apiDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getMovies = async (category: string): Promise<ContentItem[]> => {
    await apiDelay(500);
    console.log(`Fetching mock movies for category: ${category}`);
    const movies = createMockMovies(category, 20);
    return movies;
};

export const getWebSeries = async (studio: string): Promise<ContentItem[]> => {
    await apiDelay(500);
    console.log(`Fetching mock web series for studio: ${studio}`);
    const allSeries = createMockWebSeries(15);
    if (studio === 'All') {
        return allSeries;
    }
    return allSeries.filter(series => series.studio === studio);
};

export const getEpisodes = async (seriesId: string): Promise<ContentItem[]> => {
    await apiDelay(300);
    console.log(`Fetching mock episodes for seriesId: ${seriesId}`);
    return createMockEpisodes(seriesId, 12);
};

export const getStudios = async (): Promise<string[]> => {
    await apiDelay(200);
    console.log('Fetching mock studios');
    return mockStudios;
};

export const getLiveTv = async (): Promise<ContentItem[]> => {
    await apiDelay(400);
    console.log('Fetching mock live TV channels');
    return mockLiveTvChannels;
};

export const searchContent = async (query: string): Promise<ContentItem[]> => {
    await apiDelay(600);
    const trimmedQuery = query.trim().toLowerCase();
    if (!trimmedQuery) return [];
    console.log(`Searching mock content for: ${trimmedQuery}`);
    return allMockContent.filter(item =>
        item.title.toLowerCase().includes(trimmedQuery)
    );
};