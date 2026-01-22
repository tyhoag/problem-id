import { useState } from 'react'

function ProblemForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    onSubmit({ title, description })
    setTitle('')
    setDescription('')
  }

  return (
    <form className="problem-form" onSubmit={handleSubmit}>
      <h2>Add New Problem</h2>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter problem title"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the problem"
          rows={4}
        />
      </div>
      <button type="submit">Add Problem</button>
    </form>
  )
}

export default ProblemForm
