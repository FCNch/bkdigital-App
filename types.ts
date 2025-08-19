export type ContentCategory = 'Movies' | 'Web Series' | 'Live TV';
export type MovieSubCategory = 'Bangla' | 'Bollywood' | 'Hollywood';
export type WebSeriesSubCategory = 'Trending' | 'Originals' | 'Popular';

export interface ContentItem {
    id: string;
    title: string;
    imageUrl: string;
    description: string;
    type: 'movie' | 'web-series' | 'live-tv';
    studio?: string;
    year?: number;
    rating?: number;
}

// Types for Jellyfin API Response
export interface JellyfinBaseItemDto {
    Id: string;
    Name: string;
    Type: 'Movie' | 'Series' | 'LiveTvChannel';
    ImageTags: {
        Primary?: string;
    };
    Overview?: string;
    ProductionYear?: number;
    CommunityRating?: number;
    Studios?: { Name: string }[];
}

export interface JellyfinItemsResponse {
    Items: JellyfinBaseItemDto[];
}
