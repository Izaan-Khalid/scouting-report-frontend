import {useEffect, useState} from "react";
import LoadingSpinner from "./LoadingSpinner.tsx";
import type {Matchup} from "../types";


type MatchupPageProps = {
    teamAId: string;
    teamBId: string;
    onBack: () => void;
}

export default function MatchupPage({ teamAId, teamBId, onBack }: MatchupPageProps) {
    const [matchup, setMatchup] = useState<Matchup | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`https://scouting-report-backend.onrender.com/matchups/${teamAId}/vs/${teamBId}`)
            .then(res => res.json())
            .then(data => {
                setMatchup(data)
                setLoading(false)
                console.log(data)
            })
            .catch(err => {
                console.log(err)
                setLoading(false)
            })
    }, [teamAId, teamBId]);

    if (loading) {
        return <LoadingSpinner message="Loading matchup stats..." />
    }

    if (!matchup || matchup.matches_played === 0) {
        return (
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-white text-2xl mb-4">No recent matches found</div>
                    <button
                        onClick={onBack}
                        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                    >
                        Back to Search
                    </button>
                </div>
            </div>
        )
    }

    const teamAWinRate = ((matchup.team_a_wins / matchup.matches_played) * 100).toFixed(1);
    const teamBWinRate = ((matchup.team_b_wins / matchup.matches_played) * 100).toFixed(1);

    return (
        <div className="min-h-screen bg-zinc-950 p-8">
            <div className="max-w-5xl mx-auto">
                <button
                    onClick={onBack}
                    className="mb-6 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
                >
                    ← Back to Search
                </button>

                {/* Head-to-Head Header */}
                <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 mb-8">
                    <h1 className="text-4xl font-bold text-white text-center mb-6">HEAD TO HEAD</h1>

                    <div className="grid grid-cols-3 gap-4 items-center">
                        {/* Team A */}
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-white capitalize mb-2">{matchup.team_a.name}</h2>
                            <div className="text-5xl font-bold text-green-400">{matchup.team_a_wins}</div>
                            <div className="text-zinc-300 mt-2">{teamAWinRate}% Win Rate</div>
                        </div>

                        {/* VS */}
                        <div className="text-center">
                            <div className="text-6xl font-bold text-zinc-500">VS</div>
                            <div className="text-zinc-400 mt-2">{matchup.matches_played} Matches</div>
                        </div>

                        {/* Team B */}
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-white capitalize mb-2">{matchup.team_b.name}</h2>
                            <div className="text-5xl font-bold text-red-400">{matchup.team_b_wins}</div>
                            <div className="text-zinc-300 mt-2">{teamBWinRate}% Win Rate</div>
                        </div>
                    </div>
                </div>

                {/* Map Records */}
                <h2 className="text-3xl font-bold text-white mb-4">Map-by-Map Breakdown</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {matchup.map_records.map(map => {
                        const totalGames = map.team_a_wins + map.team_b_wins
                        const teamAPercent = (map.team_a_wins / totalGames) * 100
                        const teamBPercent = (map.team_b_wins / totalGames) * 100

                        return (
                            <div key={map.map} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                                <h3 className="text-2xl font-bold text-white mb-4 capitalize">{map.map}</h3>

                                {/* Visual bar showing win distribution */}
                                <div className="flex h-8 rounded-lg overflow-hidden mb-4">
                                    <div
                                        className="bg-green-500 flex items-center justify-center text-white font-bold text-sm"
                                        style={{ width: `${teamAPercent}%` }}
                                    >
                                        {map.team_a_wins > 0 && map.team_a_wins}
                                    </div>
                                    <div
                                        className="bg-red-500 flex items-center justify-center text-white font-bold text-sm"
                                        style={{ width: `${teamBPercent}%` }}
                                    >
                                        {map.team_b_wins > 0 && map.team_b_wins}
                                    </div>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400 capitalize">{matchup.team_a.name}: {map.team_a_wins}</span>
                                    <span className="text-zinc-400 capitalize">{matchup.team_b.name}: {map.team_b_wins}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}