import request from 'supertest';
import { app } from '../src/app.js';

describe('WebVerse API', () => {
  test('health endpoint reports the API is ready', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  test('technology catalog contains HTML', async () => {
    const response = await request(app).get('/api/technologies');
    expect(response.status).toBe(200);
    expect(response.body.some(item => item.id === 'html')).toBe(true);
  });

  test('unknown technology returns 404', async () => {
    const response = await request(app).get('/api/technologies/not-a-real-tech');
    expect(response.status).toBe(404);
  });
});
