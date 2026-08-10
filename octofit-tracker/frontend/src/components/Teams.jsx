import ApiTablePage from './ApiTablePage.jsx'

function Teams() {
  return (
    <ApiTablePage
      title="Teams"
      description="Review team rosters, participation, and team details."
      endpoint="/api/teams"
      resourceKey="teams"
      emptyLabel="teams"
    />
  )
}

export default Teams
