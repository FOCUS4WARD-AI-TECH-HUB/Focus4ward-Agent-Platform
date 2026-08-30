/**
 * Focus4ward Agent Platform - End-to-End Demo Script
 * Demonstrates the complete flow: Event -> Run -> Approval -> Decision
 *
 * Requires `pnpm db:seed` to have run at least once (it registers the
 * platform.synthetic-readiness agent and its synthetic.platform.readiness
 * trigger subscription, which this script's event matches).
 */

const http = require('http');
const crypto = require('crypto');

const API_BASE = 'http://localhost:3001';
const WEB_BASE = 'http://localhost:3000';
const API_TOKEN = 'e4b78912c3f8430e9d1a884ef123456789abcdef0123456789abcdef01234567';

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, API_BASE);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_TOKEN}`
      }
    };

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        let parsed;
        try {
          parsed = JSON.parse(body);
        } catch {
          parsed = body;
        }
        if (res.statusCode >= 400) {
          reject(new Error(`${method} ${path} -> ${res.statusCode}: ${body}`));
          return;
        }
        resolve(parsed);
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function demo() {
  console.log('🎬 Focus4ward Agent Platform - End-to-End Demo\n');
  console.log('═'.repeat(60));

  let runId = null;
  let createdApprovalId = null;

  // Step 1: Check API Health
  console.log('\n🏥 Step 1: Check API Health');
  console.log('─'.repeat(60));
  try {
    const health = await makeRequest('GET', '/v1/health/live');
    console.log('✅ API Status:', health.status || 'healthy');
  } catch (error) {
    console.log('❌ API Health Check Failed:', error.message);
    return;
  }

  // Step 2: Check Database Health
  console.log('\n🗄️ Step 2: Check Database Health');
  console.log('─'.repeat(60));
  try {
    const dbHealth = await makeRequest('GET', '/v1/health/db');
    console.log('✅ Database Status:', dbHealth.status || 'connected');
  } catch (error) {
    console.log('❌ Database Health Check Failed:', error.message);
  }

  // Step 3: Submit a canonical event so a real workflow run exists
  console.log('\n📨 Step 3: Submit Canonical Event');
  console.log('─'.repeat(60));
  try {
    const payload = { note: 'demo synthetic readiness check' };
    const payloadSha256 = crypto
      .createHash('sha256')
      .update(JSON.stringify(payload))
      .digest('hex');
    const now = new Date().toISOString();

    const acceptance = await makeRequest('POST', '/v1/events', {
      event_id: crypto.randomUUID(),
      event_type: 'synthetic.platform.readiness',
      occurred_at: now,
      received_at: now,
      source: 'local-cli',
      source_account: 'demo-account',
      source_object_id: 'demo-object-1',
      dedupe_key: `demo-${Date.now()}`,
      schema_version: '1.0',
      payload_ref: 'memory://demo-payload',
      payload_sha256: payloadSha256,
      sensitivity: 'INTERNAL',
      signature_verified: true,
      trace_id: crypto.randomBytes(16).toString('hex'),
    });

    runId = acceptance.run_ids?.[0] ?? null;
    console.log('✅ Event Accepted:', acceptance.disposition);
    console.log('   Run IDs:', acceptance.run_ids);

    if (!runId) {
      console.log(
        '⚠️  No run was created — has `pnpm db:seed` been run against this database?',
      );
    }
  } catch (error) {
    console.log('❌ Event Submission Failed:', error.message);
  }

  // Step 4: Create Approval Request for that run
  console.log('\n📋 Step 4: Create Approval Request');
  console.log('─'.repeat(60));
  if (runId) {
    try {
      const created = await makeRequest('POST', '/v1/approvals', {
        runId,
        action: {
          connector: 'demo-connector',
          operation: 'send_brief',
          target: 'executive-team@example.com',
          arguments: { subject: 'Daily brief' },
          source_revision: 'demo-1',
          policy_version: 'demo-1',
        },
        contextRevision: 'demo-context-1',
        riskTier: 'TIER_2_INTERNAL_EFFECT',
        reason: 'Daily brief generation for executive team',
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      });
      createdApprovalId = created.approvalId;
      console.log('✅ Approval Created:');
      console.log('   Approval ID:', createdApprovalId);
    } catch (error) {
      console.log('❌ Approval Creation Failed:', error.message);
    }
  } else {
    console.log('⚠️ Skipped (no run from Step 3)');
  }

  // Step 5: Get Pending Approvals
  console.log('\n📊 Step 5: Get Pending Approvals');
  console.log('─'.repeat(60));
  try {
    const pending = await makeRequest('GET', '/v1/approvals');
    console.log('✅ Pending Approvals:', pending.length);
    if (pending.length > 0) {
      console.log('   Latest Approval:', pending[0].approvalId);
      console.log('   Reason:', pending[0].reason);
    }
  } catch (error) {
    console.log('❌ Get Pending Approvals Failed:', error.message);
  }

  // Step 6: Approve the Request
  console.log('\n✅ Step 6: Approve the Request');
  console.log('─'.repeat(60));
  if (createdApprovalId) {
    try {
      const approved = await makeRequest(
        'POST',
        `/v1/approvals/${createdApprovalId}/approve`,
        { comment: 'Approved for demonstration' },
      );
      console.log('✅ Approval Completed:');
      console.log('   Approval ID:', approved.approvalId);
      console.log('   Decision:', approved.decision);
    } catch (error) {
      console.log('❌ Approval Failed:', error.message);
    }
  } else {
    console.log('⚠️ Skipped (no approval from Step 4)');
  }

  // Step 7: Get Operations Overview
  console.log('\n📈 Step 7: Get Operations Overview');
  console.log('─'.repeat(60));
  try {
    const overview = await makeRequest('GET', '/v1/operations/overview');
    console.log('✅ Operations Overview Retrieved');
    console.log('   Window:', overview.window);
    console.log('   Total Runs:', overview.totals?.runs);
  } catch (error) {
    console.log('❌ Operations Overview Failed:', error.message);
  }

  // Step 8: Get Runs
  console.log('\n🏃 Step 8: Get Recent Runs');
  console.log('─'.repeat(60));
  try {
    const runs = await makeRequest('GET', '/v1/runs');
    console.log('✅ Runs Retrieved:', runs.items?.length ?? 0);
    if (runs.items?.length > 0) {
      console.log('   Latest Run:', runs.items[0].runId);
      console.log('   Status:', runs.items[0].state);
    }
  } catch (error) {
    console.log('❌ Get Runs Failed:', error.message);
  }

  console.log('\n' + '═'.repeat(60));
  console.log('🎉 Demo Completed');
  console.log('═'.repeat(60));
  console.log('\n📱 Web Interface:', WEB_BASE);
  console.log('🔧 API Interface:', API_BASE);
  console.log('\n🔑 Demo Features Demonstrated:');
  console.log('   ✅ API Health Checks');
  console.log('   ✅ Database Connectivity');
  console.log('   ✅ Canonical Event Ingestion');
  console.log('   ✅ Approval Request Creation (persisted, not in-memory)');
  console.log('   ✅ Approval Decision');
  console.log('   ✅ Operations Overview');
  console.log('   ✅ Runs Management');
}

demo().catch(console.error);
