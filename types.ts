export interface ContentItem {
    id: string;
    title: string;
    name?: string;
    year?: number;
    overview?: string;
    studio?: string;
    poster?: string;
    stream?: string;
    type: 'movie' | 'series' | 'episode' | 'livetv';
    // for live tv
    tvgLogo?: string;
    groupTitle?: string;
    url?: string;
}
