import {useEffect, useState} from "react";
import LoadingSpinner from "./LoadingSpinner.tsx";
import type {Player} from "../types";


type PlayerPageProps = {
    teamId: string;
    teamName: string;
    onBack: () => void;
}

export default function PlayersPage({ teamId, teamName, onBack }: PlayerPageProps) {
    const [players, setPlayers] = useState<Player[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetch(`https://scouting-report-backend.onrender.com/teams/${teamId}/players`)
            .then(res => res.json())
            .then(data => {
                setPlayers(data)
                setIsLoading(false)
                console.log(data)
            })
            .catch(err => {
                console.log(err)
                setIsLoading(false)
            })
    }, [teamId]);

    if(isLoading) {
        return <LoadingSpinner message="Loading player stats..." />
    }

    return (
        <div className="min-h-screen bg-zinc-950 p-8">
            <div className="max-w-7xl mx-auto">
                <button
                    onClick={onBack}
                    className="mb-6 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
                >
                    ← Back
                </button>

                <h1 className="text-5xl font-bold text-white mb-2 capitalize">{teamName}</h1>
                <h2 className="text-2xl text-zinc-400 mb-8">Player Stats</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {players.map((player, index) => (
                        <div
                            key={player.name}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors"
                        >
                            {/* Rank badge for top 3 */}
                            {index < 3 && (
                                <div className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black">
                                    #{index + 1} FRAGGER
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-white mb-4">{player.name}</h3>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <div className="text-zinc-400 text-sm">K/D Ratio</div>
                                    <div className="text-2xl font-bold text-indigo-500">{player.kd_ratio}</div>
                                </div>
                                <div>
                                    <div className="text-zinc-400 text-sm">Avg Kills</div>
                                    <div className="text-2xl font-bold text-white">{player.avg_kills}</div>
                                </div>
                                <div>
                                    <div className="text-zinc-400 text-sm">Total Kills</div>
                                    <div className="text-xl font-semibold text-green-500">{player.total_kills}</div>
                                </div>
                                <div>
                                    <div className="text-zinc-400 text-sm">Games</div>
                                    <div className="text-xl font-semibold text-white">{player.games_played}</div>
                                </div>
                            </div>

                            {/* Top Agents */}
                            <div>
                                <div className="text-zinc-400 text-sm mb-2">Top Agents</div>
                                {player.top_agents.map(({ agent, games }) => (
                                    <div key={agent} className="flex justify-between items-center bg-zinc-800 rounded-lg px-3 py-2 mb-2">
                                        <span className="text-white capitalize">{agent}</span>
                                        <span className="text-zinc-400 text-sm">{games} games</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}