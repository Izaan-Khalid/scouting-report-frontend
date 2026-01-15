import type { Team } from '../types';

const CACHE_KEY = 'valorant_teams_cache';
const CACHE_DURATION = 1000 * 60 * 60 * 24; // 1 day

type CacheData = {
    data: Team[],
    timestamp: number,
}

export const getCachedTeams = (): Team[] | null => {
    try{
        const cached = localStorage.getItem(CACHE_KEY);
        if (!cached) return null;

        const { data, timestamp }: CacheData = JSON.parse(cached);
        const now = Date.now();

        // Check if cache is still valid
        if (now - timestamp < CACHE_DURATION) {
            return data;
        }

        // Cache expired, remove it
        localStorage.removeItem(CACHE_KEY);
        return null;
    } catch (err) {
        console.error('Error reading cache:', err);
        return null;
    }
}

export const setCachedTeams = (teams: Team[]) => {
    try {
        const cacheData: CacheData = {
            data: teams,
            timestamp: Date.now(),
        };
        localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (err) {
        console.error('Error writing cache:', err);
    }
}

export const clearCachedTeams = () => localStorage.removeItem(CACHE_KEY);