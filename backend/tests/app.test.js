const request = require('supertest');
const app     = require('../src/index');

describe('Health Check', () => {
  test('GET /health should return ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Users API', () => {
  test('GET /users should return array', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /users without body should return 400', async () => {
    const res = await request(app).post('/users').send({});
    expect(res.statusCode).toBe(400);
  });

  test('GET /users/999 should return 404', async () => {
    const res = await request(app).get('/users/999');
    expect(res.statusCode).toBe(404);
  });
});
