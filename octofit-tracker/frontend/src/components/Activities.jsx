import ApiTablePage from './ApiTablePage.jsx'

function Activities() {
  return (
    <ApiTablePage
      title="Activities"
      description="Track logged workouts, events, and recent performance data."
      endpoint="/api/activities"
      resourceKey="activities"
      emptyLabel="activities"
    />
  )
}

export default Activities
