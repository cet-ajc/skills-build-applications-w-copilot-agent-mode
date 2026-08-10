import ApiTablePage from './ApiTablePage.jsx'

function Users() {
  return (
    <ApiTablePage
      title="Users"
      description="View OctoFit members and their profile information."
      endpoint="/api/users"
      resourceKey="users"
      emptyLabel="users"
    />
  )
}

export default Users
