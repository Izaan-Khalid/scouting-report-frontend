import {BrowserRouter, Routes, Route, useNavigate, useParams, useLocation} from "react-router-dom";
import SearchPage from "./components/SearchPage";
import TeamPage from "./components/TeamPage";
import PlayersPage from "./components/PlayersPage";
import MatchupPage from "./components/MatchupPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<SearchPageWrapper />} />
                <Route path="/team/:teamId" element={<TeamPageWrapper />} />
                <Route path="/team/:teamId/players" element={<PlayersPageWrapper />} />
                <Route path="/matchup/:teamAId/:teamBId" element={<MatchupPageWrapper />} />
            </Routes>
        </BrowserRouter>
    )
}

// Wrappers to connect routes to your components
function SearchPageWrapper() {
    const navigate = useNavigate();

    return (
        <SearchPage
            onTeamSelect={(teamId) => navigate(`/team/${teamId}`)}
            onMatchupSelect={(teamAId, teamBId) => navigate(`/matchup/${teamAId}/${teamBId}`)}
        />
    )
}

function TeamPageWrapper() {
    const { teamId } = useParams<{ teamId: string }>();
    const navigate = useNavigate();

    if (!teamId) return <div>Invalid team</div>;

    return (
        <TeamPage
            teamId={teamId}
            onBack={() => navigate('/')}
            onViewPlayers={(teamId, teamName) => navigate(`/team/${teamId}/players`, { state: { teamName } })}
        />
    )
}

function PlayersPageWrapper() {
    const { teamId } = useParams<{ teamId: string }>();
    const navigate = useNavigate();
    const location = useLocation();

    if (!teamId) return <div>Invalid team</div>;

    const teamName = (location.state as any)?.teamName || "Team";

    return (
        <PlayersPage
            teamId={teamId}
            teamName={teamName}
            onBack={() => navigate(`/team/${teamId}`)}
        />
    )
}

function MatchupPageWrapper() {
    const { teamAId, teamBId } = useParams<{ teamAId: string; teamBId: string }>();
    const navigate = useNavigate();

    if (!teamAId || !teamBId) return <div>Invalid matchup</div>;

    return (
        <MatchupPage
            teamAId={teamAId}
            teamBId={teamBId}
            onBack={() => navigate('/')}
        />
    )
}

export default App