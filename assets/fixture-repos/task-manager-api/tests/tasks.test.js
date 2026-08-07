const request = require('supertest');
const app = require('../src/app');

describe('GET /tasks', () => {
  it('rejects requests without a token', async () => {
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(401);
  });
});
