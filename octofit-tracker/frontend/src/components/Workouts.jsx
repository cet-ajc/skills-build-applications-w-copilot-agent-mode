import ApiTablePage from './ApiTablePage.jsx'

function Workouts() {
  return (
    <ApiTablePage
      title="Workouts"
      description="Browse personalized workout suggestions from the OctoFit API."
      endpoint="/api/workouts"
      resourceKey="workouts"
      emptyLabel="workout suggestions"
    />
  )
}

export default Workouts
