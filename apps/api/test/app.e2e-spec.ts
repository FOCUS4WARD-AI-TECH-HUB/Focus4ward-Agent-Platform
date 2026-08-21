import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import {
  EventConflictError,
  EventInboxService,
  RunQueryService,
} from '@f4w/runtime';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  const eventInbox = {
    accept: jest.fn().mockResolvedValue({
      event_id: 'evt_e2e',
      disposition: 'ACCEPTED',
      run_ids: ['e1b99518-d71b-4522-8090-d3e3291bfa14'],
    }),
  };
  const runQueries = {
    list: jest.fn().mockResolvedValue({ items: [], next_cursor: null }),
    get: jest.fn().mockResolvedValue({
      run: { runId: 'e1b99518-d71b-4522-8090-d3e3291bfa14' },
      steps: [],
      approvals: [],
      actions: [],
      audit: [],
    }),
  };

  beforeAll(async () => {
    process.env.INTERNAL_API_TOKEN = 'e2e-internal-token';
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(EventInboxService)
      .useValue(eventInbox)
      .overrideProvider(RunQueryService)
      .useValue(runQueries)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/v1/events rejects unauthenticated requests', () => {
    return request(app.getHttpServer()).post('/v1/events').send({}).expect(401);
  });

  it('/v1/events rejects malformed canonical events', () => {
    return request(app.getHttpServer())
      .post('/v1/events')
      .set('Authorization', 'Bearer e2e-internal-token')
      .send({ event_id: 'incomplete' })
      .expect(400);
  });

  it('/v1/events accepts an authenticated canonical event', () => {
    const occurredAt = new Date().toISOString();
    return request(app.getHttpServer())
      .post('/v1/events')
      .set('Authorization', 'Bearer e2e-internal-token')
      .send({
        event_id: 'evt_e2e',
        event_type: 'synthetic.platform.ready',
        occurred_at: occurredAt,
        received_at: occurredAt,
        source: 'e2e-test',
        source_account: 'local',
        source_object_id: 'object-1',
        dedupe_key: 'e2e:object-1',
        schema_version: '1.0',
        payload_ref: 'memory://object-1',
        payload_sha256: 'a'.repeat(64),
        sensitivity: 'INTERNAL',
        signature_verified: true,
        trace_id: 'b'.repeat(32),
      })
      .expect(202)
      .expect({
        event_id: 'evt_e2e',
        disposition: 'ACCEPTED',
        run_ids: ['e1b99518-d71b-4522-8090-d3e3291bfa14'],
      });
  });

  it('/v1/events reports changed replay payloads as conflicts', () => {
    eventInbox.accept.mockRejectedValueOnce(
      new EventConflictError('Dedupe collision: payload hash changed'),
    );
    const occurredAt = new Date().toISOString();
    return request(app.getHttpServer())
      .post('/v1/events')
      .set('Authorization', 'Bearer e2e-internal-token')
      .send({
        event_id: 'evt_conflict',
        event_type: 'synthetic.platform.ready',
        occurred_at: occurredAt,
        received_at: occurredAt,
        source: 'e2e-test',
        source_account: 'local',
        source_object_id: 'object-conflict',
        dedupe_key: 'e2e:object-conflict',
        schema_version: '1.0',
        payload_ref: 'memory://object-conflict',
        payload_sha256: 'c'.repeat(64),
        sensitivity: 'INTERNAL',
        signature_verified: true,
        trace_id: 'd'.repeat(32),
      })
      .expect(409);
  });

  it('/v1/runs lists bounded operational summaries', () => {
    return request(app.getHttpServer())
      .get('/v1/runs?limit=25&state=COMPLETED')
      .set('Authorization', 'Bearer e2e-internal-token')
      .expect(200)
      .expect({ items: [], next_cursor: null });
  });

  it('/v1/runs/:runId validates and returns a run detail', () => {
    return request(app.getHttpServer())
      .get('/v1/runs/e1b99518-d71b-4522-8090-d3e3291bfa14')
      .set('Authorization', 'Bearer e2e-internal-token')
      .expect(200)
      .expect({
        run: { runId: 'e1b99518-d71b-4522-8090-d3e3291bfa14' },
        steps: [],
        approvals: [],
        actions: [],
        audit: [],
      });
  });

  afterAll(async () => {
    await app.close();
    delete process.env.INTERNAL_API_TOKEN;
  });
});
