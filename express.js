const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

app.use(express.json());

// Helper functions
function readData() {
  return JSON.parse(fs.readFileSync('rest.json'));
}
function writeData(data) {
  fs.writeFileSync('rest.json', JSON.stringify(data, null, 2));
}

// READ - Get all students
app.get('/students', (req, res) => {
  const data = readData();
  res.json(data.students);
});

// CREATE - Add student
app.post('/students', (req, res) => {
  const data = readData();
  const newStu = req.body;
  newStu.id = data.students.length ? data.students[data.students.length - 1].id + 1 : 1;
  data.students.push(newStu);
  writeData(data);
  res.json({ message: 'Student added', student: newStu });
});

// UPDATE - Modify student
app.put('/students/:id', (req, res) => {
  const data = readData();
  const id = parseInt(req.params.id);
  const index = data.students.findIndex(s => s.id === id);
  if (index !== -1) {
    data.students[index] = { id, ...req.body };
    writeData(data);
    res.json({ message: 'Student updated', student: data.students[index] });
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

// DELETE - Remove student
app.delete('/students/:id', (req, res) => {
  const data = readData();
  const id = parseInt(req.params.id);
  data.students = data.students.filter(s => s.id !== id);
  writeData(data);
  res.json({ message: 'Student deleted' });
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
