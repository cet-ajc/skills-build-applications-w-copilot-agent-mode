import ApiTablePage from './ApiTablePage.jsx'

function Leaderboard() {
  return (
    <ApiTablePage
      title="Leaderboard"
      description="Compare performance across OctoFit competitors and teams."
      endpoint="/api/leaderboard"
      resourceKey="leaderboard"
      emptyLabel="leaderboard entries"
    />
  )
}

export default Leaderboard
