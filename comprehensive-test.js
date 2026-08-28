/**
 * Comprehensive test suite for Focus4ward Agent Platform
 * Run with: node comprehensive-test.js
 */

const { LeadProcessor } = require('./agents/a01-lead-intake/dist/index.js');
const { BriefGenerator } = require('./agents/a12-daily-brief/dist/index.js');
const { TriageEngine } = require('./agents/a13-inbox-triage/dist/index.js');

async function runComprehensiveTests() {
  console.log('🧪 Focus4ward Agent Platform - Comprehensive Test Suite\n');
  console.log('═'.repeat(60));

  let passedTests = 0;
  let failedTests = 0;

  // Test 1: Lead Intake Agent - Valid Lead
  console.log('\n📋 Test 1: Lead Intake Agent - Valid Lead');
  console.log('─'.repeat(60));
  try {
    const processor = new LeadProcessor();
    const result = await processor.processLead({
      leadId: "test-lead-valid",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+1234567890",
      company: "Tech Corp",
      companySize: 100,
      industry: "Technology",
      region: "North America",
      source: "website",
      notes: "Interested in AI solutions"
    });
    
    if (result.leadId && result.status) {
      console.log('✅ PASSED - Lead processed with ID:', result.leadId);
      console.log('   Status:', result.status);
      console.log('   Processing Time:', result.processingTime, 'ms');
      passedTests++;
    } else {
      console.log('❌ FAILED - Lead processing returned invalid result');
      failedTests++;
    }
  } catch (error) {
    console.log('❌ FAILED - Error:', error.message);
    failedTests++;
  }

  // Test 2: Lead Intake Agent - Invalid Lead
  console.log('\n📋 Test 2: Lead Intake Agent - Invalid Lead');
  console.log('─'.repeat(60));
  try {
    const processor = new LeadProcessor();
    const result = await processor.processLead({
      leadId: "test-lead-invalid",
      firstName: "", // Invalid: empty first name
      lastName: "Doe",
      email: "invalid-email", // Invalid: bad email format
      company: "Tech Corp",
      source: "website"
    });
    
    if (result.status === "INVALID" && result.validationErrors) {
      console.log('✅ PASSED - Invalid lead correctly rejected');
      console.log('   Validation Errors:', result.validationErrors.length);
      passedTests++;
    } else {
      console.log('❌ FAILED - Invalid lead should be rejected');
      failedTests++;
    }
  } catch (error) {
    console.log('❌ FAILED - Error:', error.message);
    failedTests++;
  }

  // Test 3: Daily Brief Agent - Executive Brief
  console.log('\n📰 Test 3: Daily Brief Agent - Executive Brief');
  console.log('─'.repeat(60));
  try {
    const generator = new BriefGenerator();
    const brief = await generator.generateBrief({
      briefId: "brief-executive",
      userId: "executive-001",
      date: new Date(),
      sources: ["sales", "operations", "technical"],
      format: "markdown",
      includeTrends: true,
      includeRecommendations: true
    });
    
    if (brief.briefId && brief.title && brief.sections) {
      console.log('✅ PASSED - Executive brief generated');
      console.log('   Brief ID:', brief.briefId);
      console.log('   Title:', brief.title);
      console.log('   Sections:', brief.sections.length);
      passedTests++;
    } else {
      console.log('❌ FAILED - Brief generation incomplete');
      failedTests++;
    }
  } catch (error) {
    console.log('❌ FAILED - Error:', error.message);
    failedTests++;
  }

  // Test 4: Inbox Triage Agent - Urgent Message
  console.log('\n📧 Test 4: Inbox Triage Agent - Urgent Message');
  console.log('─'.repeat(60));
  try {
    const triage = new TriageEngine();
    const result = await triage.triageMessage({
      messageId: "msg-urgent",
      sender: "customer@example.com",
      recipient: "support@company.com",
      subject: "URGENT: Production System Down",
      body: "Our production system is completely down and we need immediate assistance.",
      timestamp: new Date(),
      priority: "urgent",
      category: "support",
      tags: ["urgent", "production"]
    });
    
    if (result.category === "urgent" && result.requiresHumanReview === true) {
      console.log('✅ PASSED - Urgent message correctly triaged');
      console.log('   Category:', result.category);
      console.log('   Confidence:', result.confidence);
      console.log('   Handler:', result.suggestedHandler);
      console.log('   Human Review Required:', result.requiresHumanReview);
      passedTests++;
    } else {
      console.log('❌ FAILED - Urgent message should require human review');
      failedTests++;
    }
  } catch (error) {
    console.log('❌ FAILED - Error:', error.message);
    failedTests++;
  }

  // Test 5: Inbox Triage Agent - Normal Message
  console.log('\n📧 Test 5: Inbox Triage Agent - Normal Message');
  console.log('─'.repeat(60));
  try {
    const triage = new TriageEngine();
    const result = await triage.triageMessage({
      messageId: "msg-normal",
      sender: "info@example.com",
      recipient: "sales@company.com",
      subject: "Product Information Request",
      body: "I would like to get more information about your AI solutions.",
      timestamp: new Date(),
      priority: "normal",
      category: "sales",
      tags: ["inquiry"]
    });
    
    if (result.category && result.confidence >= 0.5) {
      console.log('✅ PASSED - Normal message triaged successfully');
      console.log('   Category:', result.category);
      console.log('   Confidence:', result.confidence);
      console.log('   Handler:', result.suggestedHandler);
      passedTests++;
    } else {
      console.log('❌ FAILED - Normal message triage failed');
      failedTests++;
    }
  } catch (error) {
    console.log('❌ FAILED - Error:', error.message);
    failedTests++;
  }

  // Test 6: Performance Test - Bulk Processing
  console.log('\n⚡ Test 6: Performance Test - Bulk Message Processing');
  console.log('─'.repeat(60));
  try {
    const triage = new TriageEngine();
    const startTime = Date.now();
    
    for (let i = 0; i < 10; i++) {
      await triage.triageMessage({
        messageId: `msg-bulk-${i}`,
        sender: `user${i}@example.com`,
        recipient: "support@company.com",
        subject: `Test Message ${i}`,
        body: `This is test message number ${i}`,
        timestamp: new Date(),
        priority: "normal",
        category: "support",
        tags: ["test"]
      });
    }
    
    const duration = Date.now() - startTime;
    console.log('✅ PASSED - Bulk processing completed');
    console.log('   Messages Processed: 10');
    console.log('   Total Time:', duration, 'ms');
    console.log('   Average Time:', duration / 10, 'ms per message');
    passedTests++;
  } catch (error) {
    console.log('❌ FAILED - Error:', error.message);
    failedTests++;
  }

  // Test Summary
  console.log('\n' + '═'.repeat(60));
  console.log('📊 TEST SUMMARY');
  console.log('═'.repeat(60));
  console.log('Total Tests:', passedTests + failedTests);
  console.log('✅ Passed:', passedTests);
  console.log('❌ Failed:', failedTests);
  console.log('Success Rate:', ((passedTests / (passedTests + failedTests)) * 100).toFixed(1) + '%');
  
  if (failedTests === 0) {
    console.log('\n🎉 All tests passed successfully!');
  } else {
    console.log('\n⚠️ Some tests failed. Please review the errors above.');
  }
  
  console.log('\nDatabase Persistence Note:');
  console.log('All test results would normally be persisted to PostgreSQL');
  console.log('for audit trails, analytics, and workflow tracking.');
}

runComprehensiveTests().catch(console.error);
