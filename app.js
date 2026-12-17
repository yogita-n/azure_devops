const http = require('http');

const tasks = [{ id: 1, title: 'Learn Azure DevOps', done: false }];

const server = http.createServer((req, res) => {
  const body = req.url === '/tasks' ? tasks : { status: 'ok' };
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
});

if (require.main === module) {
  server.listen(process.env.PORT || 3000);
}

module.exports = server;