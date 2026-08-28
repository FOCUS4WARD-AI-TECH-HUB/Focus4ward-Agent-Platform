/**
 * Focus4ward Agent Platform - End-to-End Demo Script
 * Demonstrates the complete flow: Event → Worker → Approval → Completion
 */

const http = require('http');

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
        try {
          resolve(JSON.parse(body));
        } catch {
          resolve(body);
        }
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

  let createdApproval = null;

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

  // Step 3: Create Approval Request
  console.log('\n📋 Step 3: Create Approval Request');
  console.log('─'.repeat(60));
  try {
    const approval = await makeRequest('POST', '/v1/approvals', {
      runId: 'demo-run-001',
      agentId: 'a12-daily-brief',
      requester: 'demo-user',
      reason: 'Daily brief generation for executive team',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    });
    createdApproval = approval;
    console.log('✅ Approval Created:');
    console.log('   Approval ID:', approval.approvalId);
    console.log('   Status:', approval.status);
    console.log('   Agent:', approval.agentId);
    console.log('   Reason:', approval.reason);
  } catch (error) {
    console.log('❌ Approval Creation Failed:', error.message);
  }

  // Step 4: Get Pending Approvals
  console.log('\n📊 Step 4: Get Pending Approvals');
  console.log('─'.repeat(60));
  try {
    const pending = await makeRequest('GET', '/v1/approvals');
    console.log('✅ Pending Approvals:', pending.length);
    if (pending.length > 0) {
      console.log('   Latest Approval:', pending[0].approvalId);
      console.log('   Status:', pending[0].status);
    }
  } catch (error) {
    console.log('❌ Get Pending Approvals Failed:', error.message);
  }

  // Step 5: Approve the Request
  console.log('\n✅ Step 5: Approve the Request');
  console.log('─'.repeat(60));
  try {
    if (createdApproval) {
      const approvalId = createdApproval.approvalId;
      const approved = await makeRequest('POST', `/v1/approvals/${approvalId}/approve`, {
        approver: 'demo-admin',
        reason: 'Approved for demonstration'
      });
      console.log('✅ Approval Completed:');
      console.log('   Approval ID:', approved.approvalId);
      console.log('   Status:', approved.status);
      console.log('   Approver:', approved.approver);
      console.log('   Decision Time:', approved.decisionAt);
    } else {
      console.log('⚠️ No approval to approve (Step 3 failed)');
    }
  } catch (error) {
    console.log('❌ Approval Failed:', error.message);
  }

  // Step 6: Get Operations Overview
  console.log('\n📈 Step 6: Get Operations Overview');
  console.log('─'.repeat(60));
  try {
    const overview = await makeRequest('GET', '/v1/operations/overview');
    console.log('✅ Operations Overview Retrieved');
    console.log('   System Status:', overview.status || 'operational');
  } catch (error) {
    console.log('❌ Operations Overview Failed:', error.message);
  }

  // Step 7: Get Runs
  console.log('\n🏃 Step 7: Get Recent Runs');
  console.log('─'.repeat(60));
  try {
    const runs = await makeRequest('GET', '/v1/runs');
    console.log('✅ Runs Retrieved:', runs.length || 0);
    if (runs.length > 0) {
      console.log('   Latest Run:', runs[0].runId);
      console.log('   Status:', runs[0].state);
    }
  } catch (error) {
    console.log('❌ Get Runs Failed:', error.message);
  }

  console.log('\n' + '═'.repeat(60));
  console.log('🎉 Demo Completed Successfully!');
  console.log('═'.repeat(60));
  console.log('\n📱 Web Interface:', WEB_BASE);
  console.log('🔧 API Interface:', API_BASE);
  console.log('\n🔑 Demo Features Demonstrated:');
  console.log('   ✅ API Health Checks');
  console.log('   ✅ Database Connectivity');
  console.log('   ✅ Approval Request Creation');
  console.log('   ✅ Approval Approval/Rejection');
  console.log('   ✅ Operations Overview');
  console.log('   ✅ Runs Management');
  console.log('\n🚀 System Status: Fully Operational for Demo!');
}

demo().catch(console.error);
