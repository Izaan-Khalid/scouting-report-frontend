export type Team = {
    id: string,
    name: string,
}

export type TeamOverview = {
    overview: {
        total_games: number;
        wins: number;
        win_rate: number;
        first_bloods: number;
        first_blood_win_rate: number;
    };
    maps: Array<{
        name: string;
        games: number;
        wins: number;
        win_rate: number;
        first_blood_win_rate: number;
        comps: Array<{
            agents: string;
            count: number;
        }>;
        win_conditions: {
            Elimination: number;
            Objective: number;
        };
    }>;
    draft: {
        picks: Array<{
            map: string;
            count: number;
            order: number[];
        }>;
        bans: Array<{
            map: string;
            count: number;
            order: number[];
        }>;
    };
    insights?: {
        map_pool: string[];
        strategy: string[];
        compositions: string[];
    };
}

export type Player = {
    name: string;
    kd_ratio: number;
    avg_kills: number;
    total_kills: number;
    total_deaths: number;
    games_played: number;
    top_agents: Array<{
        agent: string;
        games: number;
    }>;
}

export type Matchup = {
    team_a: { id: string; name: string };
    team_b: { id: string; name: string };
    matches_played: number;
    team_a_wins: number;
    team_b_wins: number;
    map_records: Array<{
        map: string;
        team_a_wins: number;
        team_b_wins: number;
    }>;
}
