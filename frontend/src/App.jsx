import { useState, useEffect } from 'react'
import ProblemForm from './components/ProblemForm'
import ProblemList from './components/ProblemList'

const API_URL = 'http://localhost:3001/api'

function App() {
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProblems()
  }, [])

  const fetchProblems = async () => {
    try {
      const response = await fetch(`${API_URL}/problems`)
      if (!response.ok) throw new Error('Failed to fetch problems')
      const data = await response.json()
      setProblems(data)
      setError(null)
    } catch (err) {
      setError('Failed to load problems. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const addProblem = async (problemData) => {
    try {
      const response = await fetch(`${API_URL}/problems`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(problemData)
      })
      if (!response.ok) throw new Error('Failed to add problem')
      const newProblem = await response.json()
      setProblems([...problems, newProblem])
      setError(null)
    } catch (err) {
      setError('Failed to add problem. Please try again.')
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Problem Tracker</h1>
      </header>
      <main>
        <ProblemForm onSubmit={addProblem} />
        {error && <div className="error">{error}</div>}
        {loading ? (
          <p className="loading">Loading problems...</p>
        ) : (
          <ProblemList problems={problems} />
        )}
      </main>
    </div>
  )
}

export default App
