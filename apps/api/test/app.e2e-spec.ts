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
import { OidcTokenVerifier } from './../src/authentication';
import {
  AgentCatalogResponseSchema,
  ApiErrorSchema,
  OperationsOverviewResponseSchema,
} from '@f4w/contracts';

const runId = 'e1b99518-d71b-4522-8090-d3e3291bfa14';
const runSummary = {
  runId,
  eventId: 'evt_e2e',
  eventType: 'synthetic.platform.ready',
  agentId: 'operations-agent',
  agentName: 'Operations agent',
  agentOwner: 'Platform Engineering',
  agentVersion: 1,
  state: 'COMPLETED',
  riskTier: 'TIER_2_INTERNAL_EFFECT',
  correlationId: 'corr-e2e',
  startedAt: '2026-08-21T09:00:00.000Z',
  completedAt: '2026-08-21T09:00:01.000Z',
  errorClass: null,
} as const;

const runDetail = {
  run: {
    ...runSummary,
    source: 'e2e-test',
    currentSourceRevision: 'rev-1',
    errorDetail: null,
  },
  steps: [],
  approvals: [],
  actions: [],
  outputs: [],
  audit: [],
  redactedFields: [],
};

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  const eventInbox = {
    accept: jest.fn().mockResolvedValue({
      event_id: 'evt_e2e',
      disposition: 'ACCEPTED',
      run_ids: [runId],
    }),
  };
  const runQueries = {
    list: jest.fn().mockResolvedValue({ items: [], next_cursor: null }),
    get: jest.fn().mockResolvedValue(runDetail),
    overview: jest.fn().mockResolvedValue({
      generatedAt: '2026-08-21T10:00:00.000Z',
      window: '24h',
      totals: {
        runs: 1,
        active: 0,
        completed: 1,
        failed: 0,
        waitingApproval: 0,
      },
      byState: [{ state: 'COMPLETED', count: 1 }],
      byAgent: [
        {
          agentId: 'operations-agent',
          agentName: 'Operations agent',
          count: 1,
          failed: 0,
          active: 0,
        },
      ],
      recentRuns: [runSummary],
    }),
    listAgentCatalog: jest.fn().mockResolvedValue({
      generatedAt: '2026-08-21T10:00:00.000Z',
      agents: [
        {
          agentId: 'operations-agent',
          agentName: 'Operations agent',
          ownerName: 'Platform Engineering',
          escalationOwner: null,
          riskTier: 'TIER_2_INTERNAL_EFFECT',
          active: true,
          agentVersion: 1,
          versionStatus: 'ACTIVE',
          purpose: 'Verify the governed runtime',
          allowedEffects: [],
          releasedAt: '2026-08-21T00:00:00.000Z',
          stats: {
            totalRuns: 1,
            active: 0,
            completed: 1,
            failed: 0,
            lastRunAt: '2026-08-21T09:00:00.000Z',
          },
        },
      ],
    }),
  };
  const oidc = {
    verify: jest.fn(async (token: string) => {
      if (token === 'read-token') {
        return {
          authType: 'oidc' as const,
          subject: 'auth0|reader',
          permissions: new Set(['operations:read', 'runs:read']),
          roles: ['read-only'],
        };
      }
      if (token === 'sensitive-token') {
        return {
          authType: 'oidc' as const,
          subject: 'auth0|auditor',
          permissions: new Set([
            'operations:read',
            'runs:read',
            'runs:read:sensitive',
          ]),
          roles: ['auditor'],
        };
      }
      if (token === 'runs-only-token') {
        return {
          authType: 'oidc' as const,
          subject: 'auth0|runs-only',
          permissions: new Set(['runs:read']),
          roles: ['read-only'],
        };
      }
      return Promise.reject(new Error('invalid token'));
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
      .overrideProvider(OidcTokenVerifier)
      .useValue(oidc)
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
        run_ids: [runId],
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

  it('/v1/runs accepts an OIDC principal with runs:read', () => {
    return request(app.getHttpServer())
      .get('/v1/runs?agent_id=operations-agent&owner=Platform%20Engineering')
      .set('Authorization', 'Bearer read-token')
      .expect(200)
      .expect({ items: [], next_cursor: null });
  });

  it('/v1/runs rejects invalid OIDC tokens', () => {
    return request(app.getHttpServer())
      .get('/v1/runs')
      .set('Authorization', 'Bearer invalid-token')
      .expect(401);
  });

  it('/v1/runs/:runId validates and returns a run detail', () => {
    return request(app.getHttpServer())
      .get(`/v1/runs/${runId}`)
      .set('Authorization', 'Bearer e2e-internal-token')
      .expect(200)
      .expect(runDetail);
  });

  it('/v1/runs/:runId requests redacted detail for basic readers', async () => {
    await request(app.getHttpServer())
      .get(`/v1/runs/${runId}`)
      .set('Authorization', 'Bearer read-token')
      .expect(200);
    expect(runQueries.get).toHaveBeenLastCalledWith(runId, false);
  });

  it('/v1/runs/:runId requests sensitive detail for auditors', async () => {
    await request(app.getHttpServer())
      .get(`/v1/runs/${runId}`)
      .set('Authorization', 'Bearer sensitive-token')
      .expect(200);
    expect(runQueries.get).toHaveBeenLastCalledWith(runId, true);
  });

  it('/v1/operations/overview enforces operations:read', () => {
    return request(app.getHttpServer())
      .get('/v1/operations/overview?window=24h')
      .set('Authorization', 'Bearer read-token')
      .expect(200)
      .expect((response) => {
        const body: unknown = response.body;
        expect(OperationsOverviewResponseSchema.parse(body).totals.runs).toBe(
          1,
        );
      });
  });

  it('/v1/operations/overview rejects invalid windows', () => {
    return request(app.getHttpServer())
      .get('/v1/operations/overview?window=1h')
      .set('Authorization', 'Bearer read-token')
      .expect(400);
  });

  it('/v1/operations/overview rejects missing permissions', () => {
    return request(app.getHttpServer())
      .get('/v1/operations/overview')
      .set('Authorization', 'Bearer runs-only-token')
      .expect(403)
      .expect((response) => {
        const body: unknown = response.body;
        expect(ApiErrorSchema.parse(body).code).toBe('FORBIDDEN');
      });
  });

  it('/v1/agents lists the full registered fleet, including never-run agents', () => {
    return request(app.getHttpServer())
      .get('/v1/agents')
      .set('Authorization', 'Bearer read-token')
      .expect(200)
      .expect((response) => {
        const body: unknown = response.body;
        const parsed = AgentCatalogResponseSchema.parse(body);
        expect(parsed.agents).toHaveLength(1);
        expect(parsed.agents[0]?.agentId).toBe('operations-agent');
        expect(parsed.agents[0]?.stats.totalRuns).toBe(1);
      });
  });

  it('/v1/agents rejects missing permissions', () => {
    return request(app.getHttpServer())
      .get('/v1/agents')
      .set('Authorization', 'Bearer runs-only-token')
      .expect(403);
  });

  afterAll(async () => {
    await app.close();
    delete process.env.INTERNAL_API_TOKEN;
  });
});
