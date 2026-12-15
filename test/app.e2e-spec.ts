import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
    await app.init();
  });

  afterAll(async () => app.close());

  it('POST /api/communities creates a community (201)', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Community Test', description: 'Testing the API', type: 'public' })
      .expect(201);
    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe('Community Test');
    expect(response.body.createdAt).toBeDefined();
  });

  it('GET /api/communities filters by name (200)', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/communities?search=Community')
      .expect(200);
    expect(response.body.some((item: { name: string }) => item.name === 'Community Test')).toBe(true);
  });

  it('GET /api/communities/:id returns 404 when missing', async () => {
    await request(app.getHttpServer()).get('/api/communities/not-a-real-id').expect(404);
  });
});
