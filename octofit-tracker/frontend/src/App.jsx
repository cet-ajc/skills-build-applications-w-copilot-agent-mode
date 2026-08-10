import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom'
import logo from './assets/octofitapp-small.png'
import Activities from './components/Activities.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Teams from './components/Teams.jsx'
import Users from './components/Users.jsx'
import Workouts from './components/Workouts.jsx'
import './App.css'

const navItems = [
  { to: '/users', label: 'Users' },
  { to: '/teams', label: 'Teams' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/workouts', label: 'Workouts' },
]

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell bg-body-tertiary min-vh-100">
        <header className="border-bottom bg-white shadow-sm">
          <nav className="navbar navbar-expand-lg">
            <div className="container py-2">
              <div className="navbar-brand d-flex align-items-center gap-3 mb-0">
                <img src={logo} alt="OctoFit Tracker logo" className="app-logo" />
                <div>
                  <span className="fw-bold text-dark d-block">OctoFit Tracker</span>
                  <small className="text-muted">Fitness insights for every team</small>
                </div>
              </div>

              <ul className="navbar-nav ms-lg-auto flex-row flex-wrap gap-2">
                {navItems.map((item) => (
                  <li className="nav-item" key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `nav-link px-3 rounded-pill ${isActive ? 'active fw-semibold text-white bg-primary' : 'text-secondary'}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </header>

        <main className="container py-4 py-lg-5">
          <section className="hero-card card border-0 shadow-sm mb-4">
            <div className="card-body p-4 p-lg-5">
              <p className="text-uppercase text-primary fw-semibold small mb-2">Presentation tier</p>
              <h1 className="display-6 fw-bold text-dark mb-3">Monitor users, teams, activity, and workouts in one place.</h1>
              <p className="lead text-secondary mb-0">
                OctoFit Tracker fetches live data from the API on port 8000 and presents it in a simple dashboard.
              </p>
            </div>
          </section>

          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<Users />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/workouts" element={<Workouts />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
