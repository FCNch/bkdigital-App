import type { ContentItem, MovieSubCategory, WebSeriesSubCategory } from '../types';
import { JELLYFIN_SERVER, JELLYFIN_API_KEY, JELLYFIN_USER_ID, MOVIE_CATEGORY_IDS, WEB_SERIES_PARENT_ID, LIVE_TV_M3U_URL } from '../constants';
import type { JellyfinBaseItemDto, JellyfinItemsResponse } from '../types';

// NOTE: For this to work, the Jellyfin server at JELLYFIN_SERVER must have CORS configured
// to allow requests from the origin where this web app is served.
// In a production environment, it's recommended to proxy API requests through your own backend
// to hide the Jellyfin server address and API key from the client.

const apiHeaders = {
    'Accept': 'application/json',
    'X-Emby-Token': JELLYFIN_API_KEY,
};

const buildImageUrl = (itemId: string, imageTag?: string): string => {
    if (!imageTag) {
        // Fallback image if none is available from Jellyfin
        return `https://picsum.photos/seed/${itemId}/400/600`;
    }
    return `${JELLYFIN_SERVER}/Items/${itemId}/Images/Primary?tag=${imageTag}&fillHeight=600&fillWidth=400&quality=90`;
};

const mapJellyfinItemToContentItem = (item: JellyfinBaseItemDto): ContentItem => ({
    id: item.Id,
    title: item.Name,
    imageUrl: buildImageUrl(item.Id, item.ImageTags?.Primary),
    description: item.Overview || 'No description available.',
    type: item.Type === 'Movie' ? 'movie' : (item.Type === 'Series' ? 'web-series' : 'live-tv'),
    studio: item.Studios?.[0]?.Name || 'Unknown Studio',
    year: item.ProductionYear,
    rating: item.CommunityRating ? Math.round(item.CommunityRating * 10) / 10 : undefined,
});

const fetchFromJellyfin = async <T>(endpoint: string): Promise<T | null> => {
    try {
        const response = await fetch(`${JELLYFIN_SERVER}${endpoint}`, { headers: apiHeaders });
        if (!response.ok) {
            console.error(`Jellyfin API error: ${response.status} ${response.statusText}`);
            const errorBody = await response.text();
            console.error('Error Body:', errorBody);
            return null;
        }
        return response.json() as Promise<T>;
    } catch (error) {
        console.error('Failed to fetch from Jellyfin API. Check server address and CORS settings.', error);
        return null;
    }
};

const parseM3U = (m3uText: string): ContentItem[] => {
    const lines = m3uText.split('\n');
    const channels: ContentItem[] = [];

    for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith('#EXTINF:')) {
            const infoLine = lines[i];
            const streamUrl = lines[i + 1]?.trim();

            if (!streamUrl || streamUrl.startsWith('#')) {
                continue; // Skip if there's no valid URL on the next line
            }

            const titleMatch = infoLine.match(/tvg-name="([^"]+)"/);
            const fallbackTitleMatch = infoLine.match(/,([^,]+)$/);
            const logoMatch = infoLine.match(/tvg-logo="([^"]+)"/);

            const title = (titleMatch?.[1] || fallbackTitleMatch?.[1] || 'Unknown Channel').trim();
            const imageUrl = logoMatch?.[1] || `https://picsum.photos/seed/${encodeURIComponent(title)}/400/600`; // Fallback image

            channels.push({
                id: streamUrl, // Use URL as a unique ID for live channels
                title,
                imageUrl,
                description: `Live TV Channel: ${title}`,
                type: 'live-tv',
                studio: 'Live',
            });
        }
    }
    return channels;
};


export class JellyfinService {
    static async getMovies(category: MovieSubCategory): Promise<ContentItem[]> {
        console.log(`Fetching movies for category from Jellyfin: ${category}`);
        const parentId = MOVIE_CATEGORY_IDS[category];
        if (!parentId) {
            console.error(`No collection ID found for category: ${category}`);
            return [];
        }
        const endpoint = `/Users/${JELLYFIN_USER_ID}/Items?ParentId=${parentId}&Recursive=true&IncludeItemTypes=Movie&Fields=PrimaryImageAspectRatio,Overview,ProductionYear,CommunityRating,Studios`;
        
        const data = await fetchFromJellyfin<JellyfinItemsResponse>(endpoint);
        return data ? data.Items.map(mapJellyfinItemToContentItem) : [];
    }

    static async getWebSeries(category: WebSeriesSubCategory): Promise<ContentItem[]> {
        console.log(`Fetching web series for category from Jellyfin: ${category}`);
        // Note: The provided config has one ParentId for all web series.
        // Client-side sorting/filtering could be applied for 'Trending', 'Originals', etc.
        const endpoint = `/Users/${JELLYFIN_USER_ID}/Items?ParentId=${WEB_SERIES_PARENT_ID}&Recursive=true&IncludeItemTypes=Series&Fields=PrimaryImageAspectRatio,Overview,ProductionYear,CommunityRating,Studios`;

        const data = await fetchFromJellyfin<JellyfinItemsResponse>(endpoint);
        return data ? data.Items.map(mapJellyfinItemToContentItem) : [];
    }

    static async getLiveTvChannels(): Promise<ContentItem[]> {
        console.log(`Fetching Live TV channels from M3U playlist: ${LIVE_TV_M3U_URL}`);
        try {
            const response = await fetch(LIVE_TV_M3U_URL);
            if (!response.ok) {
                console.error(`Failed to fetch M3U playlist: ${response.status} ${response.statusText}`);
                return [];
            }
            const m3uText = await response.text();
            return parseM3U(m3uText);
        } catch (error) {
            console.error('Error fetching or parsing M3U playlist:', error);
            return [];
        }
    }
}