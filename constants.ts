import type { MovieSubCategory, WebSeriesSubCategory } from './types';

// ================= JELLYFIN CONFIG =================
export const JELLYFIN_SERVER = 'http://10.10.10.10'; // Emby/Jellyfin base URL
export const JELLYFIN_API_KEY = '62424719881341a28e0c3ff4e82f801b';
export const JELLYFIN_USER_ID = 'a00597b698c44360918829e0d21cb7e2';

// Category => Collection ID mapping for Movies library
export const MOVIE_CATEGORY_IDS: Record<MovieSubCategory, string> = {
    'Bangla': '4cdf0d3758274e7587e5445e48d6604b',
    'Bollywood': '93e4400f360309dea91e20814acbc244',
    'Hollywood': '9641881db42279e56db7239236a6d492'
};

// Parent ID for Web Series library
export const WEB_SERIES_PARENT_ID = '2704a4f904f147fd945a4f5b25ffa320';

// Remote URL for Live TV M3U playlist
export const LIVE_TV_M3U_URL = 'https://raw.githubusercontent.com/abusaeeidx/Ayna-Playlists-free-Version/refs/heads/main/playlist.m3u';
// ===================================================


export const MOVIE_SUB_CATEGORIES: MovieSubCategory[] = ['Bangla', 'Bollywood', 'Hollywood'];
export const WEB_SERIES_SUB_CATEGORIES: WebSeriesSubCategory[] = ['Trending', 'Originals', 'Popular'];

export const STUDIOS: string[] = ['Studio Ghibli', 'Pixar', 'Marvel Studios', 'DC Studios', 'Warner Bros.'];