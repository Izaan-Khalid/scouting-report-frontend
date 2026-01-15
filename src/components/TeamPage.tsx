import { useEffect, useState } from "react";
import type {Team, TeamOverview} from "../types";
import { getCachedTeams, setCachedTeams } from "../utils/cache";
import LoadingSpinner from "./LoadingSpinner";

type TeamPageProps = {
    teamId: string;
    onBack: () => void;
    onViewPlayers: (teamId: string, teamName: string) => void;  // ADD THIS
}

export default function TeamPage({ teamId, onBack, onViewPlayers }: TeamPageProps) {
    const [teamData, setTeamData] = useState<TeamOverview | null>(null)
    const [teamName, setTeamName] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchTeamData = async () => {
            try {
                // Use cached teams if available
                let teams: Team[] = getCachedTeams() || [];
                if (!teams) {
                    const teamsRes = await fetch("https://scouting-report-backend.onrender.com/teams")
                    teams = await teamsRes.json()
                    setCachedTeams(teams);
                }

                const team = teams?.find((t: Team) => t.id === teamId)
                setTeamName(team?.name || '')

                const overviewRes = await fetch(`https://scouting-report-backend.onrender.com/teams/${teamId}/overall`)
                const overview = await overviewRes.json()

                setTeamData(overview)
                setLoading(false)
            } catch (err) {
                console.log(err)
                setLoading(false)
            }
        }

        fetchTeamData()
    }, [teamId])

    if (loading) {
        return <LoadingSpinner message="Loading team stats..." />
    }

    if (!teamData) {
        return (
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-white text-2xl mb-4">Team not found</div>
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

    return (
        <div className="min-h-screen bg-zinc-950 p-8">
            <div className="max-w-7xl mx-auto">

                <div className="flex gap-4 mb-6">
                    <button
                        onClick={onBack}
                        className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
                    >
                        ← Back to Search
                    </button>
                    <button
                        onClick={() => onViewPlayers(teamId, teamName)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                    >
                        👥 View Players
                    </button>
                </div>

                <h1 className="text-5xl font-bold text-white mb-8 capitalize">{teamName}</h1>

                {/* Overview Stats */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="text-zinc-400 text-sm mb-2">Total Games</div>
                        <div className="text-3xl font-bold text-white">{teamData.overview.total_games}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="text-zinc-400 text-sm mb-2">Wins</div>
                        <div className="text-3xl font-bold text-green-500">{teamData.overview.wins}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="text-zinc-400 text-sm mb-2">Win Rate</div>
                        <div className="text-3xl font-bold text-indigo-500">{teamData.overview.win_rate.toFixed(1)}%</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="text-zinc-400 text-sm mb-2">First Bloods</div>
                        <div className="text-3xl font-bold text-white">{teamData.overview.first_bloods}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="text-zinc-400 text-sm mb-2">FB Win Rate</div>
                        <div className="text-3xl font-bold text-indigo-500">{teamData.overview.first_blood_win_rate.toFixed(1)}%</div>
                    </div>
                </div>

                {/* Key Insights Section */}
                {teamData.insights && (
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-white mb-4">🎯 Scouting Report: Key Insights</h2>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                            {/* Map Pool */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-indigo-400 mb-4 flex items-center gap-2">
                                    🗺️ Map Pool Analysis
                                </h3>
                                <div className="space-y-3">
                                    {teamData.insights.map_pool.length > 0 ? (
                                        teamData.insights.map_pool.map((insight: string, i: number) => (
                                            <div key={i} className="bg-zinc-800/50 rounded-lg p-3">
                                                <p className="text-zinc-200 text-sm leading-relaxed">{insight}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-zinc-500 text-sm">Insufficient data for map analysis</p>
                                    )}
                                </div>
                            </div>

                            {/* Strategic Tendencies */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-green-400 mb-4 flex items-center gap-2">
                                    ⚔️ Strategic Tendencies
                                </h3>
                                <div className="space-y-3">
                                    {teamData.insights.strategy.length > 0 ? (
                                        teamData.insights.strategy.map((insight: string, i: number) => (
                                            <div key={i} className="bg-zinc-800/50 rounded-lg p-3">
                                                <p className="text-zinc-200 text-sm leading-relaxed">{insight}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-zinc-500 text-sm">Insufficient data for strategic analysis</p>
                                    )}
                                </div>
                            </div>

                            {/* Compositions */}
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-purple-400 mb-4 flex items-center gap-2">
                                    📋 Composition Patterns
                                </h3>
                                <div className="space-y-3">
                                    {teamData.insights.compositions.length > 0 ? (
                                        teamData.insights.compositions.map((insight: string, i: number) => (
                                            <div key={i} className="bg-zinc-800/50 rounded-lg p-3">
                                                <p className="text-zinc-200 text-sm leading-relaxed">{insight}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-zinc-500 text-sm">Insufficient data for composition analysis</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Map Stats */}
                <h2 className="text-3xl font-bold text-white mb-4">Map Performance</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {teamData.maps.map(map => (
                        <div key={map.name} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                            <h3 className="text-2xl font-bold text-white mb-4 capitalize">{map.name}</h3>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <div className="text-zinc-400 text-sm">Games Played</div>
                                    <div className="text-xl font-semibold text-white">{map.games}</div>
                                </div>
                                <div>
                                    <div className="text-zinc-400 text-sm">Wins</div>
                                    <div className="text-xl font-semibold text-green-500">{map.wins}</div>
                                </div>
                                <div>
                                    <div className="text-zinc-400 text-sm">Win Rate</div>
                                    <div className="text-xl font-semibold text-indigo-500">{map.win_rate.toFixed(1)}%</div>
                                </div>
                                <div>
                                    <div className="text-zinc-400 text-sm">FB Win Rate</div>
                                    <div className="text-xl font-semibold text-indigo-500">{map.first_blood_win_rate.toFixed(1)}%</div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="text-zinc-400 text-sm mb-2">Compositions</div>
                                {map.comps.map((comp, i) => (
                                    <div key={i} className="bg-zinc-800 rounded-lg p-3 mb-2">
                                        <div className="text-white text-sm capitalize">{comp.agents}</div>
                                        <div className="text-zinc-400 text-xs">Played {comp.count} times</div>
                                    </div>
                                ))}
                            </div>

                            <div>
                                <div className="text-zinc-400 text-sm mb-2">Win Conditions</div>
                                <div className="flex gap-4">
                                    <div className="bg-zinc-800 rounded-lg p-3 flex-1">
                                        <div className="text-white font-semibold">{map.win_conditions.Elimination}</div>
                                        <div className="text-zinc-400 text-xs">Elimination</div>
                                    </div>
                                    <div className="bg-zinc-800 rounded-lg p-3 flex-1">
                                        <div className="text-white font-semibold">{map.win_conditions.Objective}</div>
                                        <div className="text-zinc-400 text-xs">Objective</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Draft Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <h3 className="text-2xl font-bold text-white mb-4">Map Picks</h3>
                        {teamData.draft.picks.map((pick, i) => (
                            <div key={i} className="bg-zinc-800 rounded-lg p-4 mb-3">
                                <div className="flex justify-between items-center">
                                    <div className="text-white font-semibold capitalize">{pick.map}</div>
                                    <div className="text-zinc-400 text-sm">Picked {pick.count} times</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <h3 className="text-2xl font-bold text-white mb-4">Map Bans</h3>
                        {teamData.draft.bans.map((ban, i) => (
                            <div key={i} className="bg-zinc-800 rounded-lg p-4 mb-3">
                                <div className="flex justify-between items-center">
                                    <div className="text-white font-semibold capitalize">{ban.map}</div>
                                    <div className="text-zinc-400 text-sm">Banned {ban.count} times</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}