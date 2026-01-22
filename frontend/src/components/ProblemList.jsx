function ProblemList({ problems }) {
  if (problems.length === 0) {
    return (
      <div className="problem-list empty">
        <p>No problems tracked yet. Add one above!</p>
      </div>
    )
  }

  return (
    <div className="problem-list">
      <h2>Problems ({problems.length})</h2>
      <ul>
        {problems.map((problem) => (
          <li key={problem.id} className="problem-item">
            <h3>{problem.title}</h3>
            {problem.description && <p>{problem.description}</p>}
            <span className="problem-date">
              {new Date(problem.createdAt).toLocaleDateString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProblemList
