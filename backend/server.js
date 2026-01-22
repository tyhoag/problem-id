const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'data', 'problems.json');

app.use(cors());
app.use(express.json());

// Helper to read problems from file
function readProblems() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading problems:', error);
    return [];
  }
}

// Helper to write problems to file
function writeProblems(problems) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(problems, null, 2));
  } catch (error) {
    console.error('Error writing problems:', error);
    throw error;
  }
}

// GET /api/problems - Fetch all problems
app.get('/api/problems', (req, res) => {
  const problems = readProblems();
  res.json(problems);
});

// POST /api/problems - Add a new problem
app.post('/api/problems', (req, res) => {
  const { title, description } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const problems = readProblems();
  const newProblem = {
    id: uuidv4(),
    title: title.trim(),
    description: description ? description.trim() : '',
    createdAt: new Date().toISOString()
  };

  problems.push(newProblem);
  writeProblems(problems);

  res.status(201).json(newProblem);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
