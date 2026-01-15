import { useEffect, useState, useRef } from "react";
import type {Team} from "../types";
import { getCachedTeams, setCachedTeams } from "../utils/cache";
import LoadingSpinner from "./LoadingSpinner";

type SearchPageProps = {
    onTeamSelect: (teamId: string) => void;
    onMatchupSelect: (teamAId: string, teamBId: string) => void;
}

export default function SearchPage({ onTeamSelect, onMatchupSelect }: SearchPageProps) {
    const [teams, setTeams] = useState<Team[]>(() => getCachedTeams() || [])
    const [teamName, setTeamName] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const [loading, setLoading] = useState(() => !getCachedTeams())
    const [teamAId, setTeamAId] = useState('')
    const [teamBId, setTeamBId] = useState('')
    const wrapperRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (teams.length > 0) return;

        fetch("https://scouting-report-backend.onrender.com/teams")
            .then(res => res.json())
            .then(fetchedTeams => {
                setTeams(fetchedTeams);
                setCachedTeams(fetchedTeams);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            })
    }, [teams.length])

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const filteredTeams = teams.filter(team =>
        team.name.toLowerCase().includes(teamName.toLowerCase())
    )

    if (loading) {
        return <LoadingSpinner message="Loading teams..." />
    }

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-8">
            <div className="w-full max-w-2xl">
                <h1 className="text-5xl font-bold text-white mb-4 text-center">
                    Valorant Scouting
                </h1>
                <p className="text-zinc-400 text-center mb-8">Search for a team to view their stats</p>

                {/* TEAM SEARCH DROPDOWN */}
                <div ref={wrapperRef} className="relative w-full">
                    <input
                        type="text"
                        placeholder="Search team name..."
                        value={teamName}
                        onChange={e => {
                            setTeamName(e.target.value)
                            setIsOpen(true)
                        }}
                        onFocus={() => setIsOpen(true)}
                        className="w-full px-6 py-4 text-xl text-white bg-zinc-900 border border-zinc-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                    />

                    <div className={`absolute w-full mt-2 bg-zinc-900 border border-zinc-700 rounded-2xl z-10 max-h-60 overflow-y-auto overflow-x-hidden transition-all duration-300 origin-top ${isOpen && teamName ? 'opacity-100 scale-y-100 translate-y-0' : 'opacity-0 scale-y-95 -translate-y-2 pointer-events-none'}`}>
                        {filteredTeams.length > 0 ? (
                            filteredTeams.map((team, index) => (
                                <div
                                    key={team.id}
                                    onClick={() => {
                                        onTeamSelect(team.id)  // USE IT HERE
                                        setIsOpen(false)
                                    }}
                                    className="px-6 py-4 cursor-pointer text-white hover:bg-zinc-800 first:rounded-t-2xl last:rounded-b-2xl transition-all duration-200"
                                    style={{
                                        animation: 'fadeInSlide 0.3s ease-out',
                                        animationDelay: `${index * 30}ms`,
                                        animationFillMode: 'backwards'
                                    }}
                                >
                                    {team.name}
                                </div>
                            ))
                        ) : (
                            <div className="px-6 py-4 text-zinc-500">No Teams Found</div>
                        )}
                    </div>
                </div>

                {/* MATCHUP COMPARISON SECTION */}
                <div className="mt-12 p-6 bg-zinc-900 border border-zinc-700 rounded-2xl">
                    <h2 className="text-2xl font-bold text-white mb-4">Compare Teams</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <select
                            value={teamAId}
                            onChange={(e) => setTeamAId(e.target.value)}
                            className="px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="">Select Team A</option>
                            {teams.map(team => (
                                <option key={team.id} value={team.id} className="capitalize">
                                    {team.name}
                                </option>
                            ))}
                        </select>
                        <select
                            value={teamBId}
                            onChange={(e) => setTeamBId(e.target.value)}
                            className="px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="">Select Team B</option>
                            {teams.map(team => (
                                <option key={team.id} value={team.id} className="capitalize">
                                    {team.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        onClick={() => {
                            if (teamAId && teamBId) {
                                onMatchupSelect(teamAId, teamBId)
                            }
                        }}
                        disabled={!teamAId || !teamBId}
                        className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-zinc-700 disabled:to-zinc-700 text-white font-semibold rounded-lg transition-all disabled:cursor-not-allowed"
                    >
                        Compare Teams
                    </button>
                </div>
            </div>
        </div>
    )
}