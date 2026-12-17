const test = require('node:test');
const assert = require('node:assert');
const server = require('./app');

test('GET /tasks returns the task list', async () => {
  await new Promise(resolve => server.listen(0, resolve));
  const res = await fetch(`http://localhost:${server.address().port}/tasks`);
  const data = await res.json();
  server.close();
  assert.strictEqual(data.length, 1);
});