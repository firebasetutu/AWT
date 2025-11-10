const http = require('http');
const fs = require('fs');
const url = require('url');
const port = 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  const q = url.parse(req.url, true);
  const path = q.pathname;
  const method = req.method;
  let data = JSON.parse(fs.readFileSync('rest.json'));

  if (path === '/students' && method === 'GET')
    res.end(JSON.stringify(data.students));

  else if (path === '/students' && method === 'POST') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      let s = JSON.parse(body);
      s.id = data.students.length ? data.students[data.students.length - 1].id + 1 : 1;
      data.students.push(s);
      fs.writeFileSync('rest.json', JSON.stringify(data, null, 2));
      res.end(JSON.stringify({ msg: 'Added', s }));
    });
  }

  else if (path.startsWith('/students/') && method === 'PUT') {
    const id = parseInt(path.split('/')[2]);
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      let s = JSON.parse(body);
      const i = data.students.findIndex(x => x.id === id);
      if (i !== -1) {
        data.students[i] = { id, ...s };
        fs.writeFileSync('rest.json', JSON.stringify(data, null, 2));
        res.end(JSON.stringify({ msg: 'Updated', s: data.students[i] }));
      } else res.end(JSON.stringify({ msg: 'Not found' }));
    });
  }

  else if (path.startsWith('/students/') && method === 'DELETE') {
    const id = parseInt(path.split('/')[2]);
    data.students = data.students.filter(x => x.id !== id);
    fs.writeFileSync('rest.json', JSON.stringify(data, null, 2));
    res.end(JSON.stringify({ msg: 'Deleted' }));
  }

  else res.end(JSON.stringify({ msg: 'Invalid route' }));
});

server.listen(port, () => console.log(`Server running at http://localhost:${port}`));