/**
 * Test script for implemented agents with database persistence
 * Run with: node test-agents.js
 */

const { LeadProcessor } = require('./agents/a01-lead-intake/dist/index.js');
const { BriefGenerator } = require('./agents/a12-daily-brief/dist/index.js');
const { TriageEngine } = require('./agents/a13-inbox-triage/dist/index.js');

async function testAgents() {
  console.log('🚀 Testing Implemented Agents with Database Persistence\n');

  // Test 1: Lead Intake Agent
  console.log('📋 Test 1: Lead Intake Agent');
  console.log('─'.repeat(50));
  try {
    const leadProcessor = new LeadProcessor();
    const leadResult = await leadProcessor.processLead({
      leadId: "test-lead-001",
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
    
    console.log('✅ Lead processed successfully:');
    console.log('   Lead ID:', leadResult.leadId);
    console.log('   Status:', leadResult.status);
    console.log('   Qualification Score:', leadResult.qualificationScore);
    console.log('   Processing Time:', leadResult.processingTime, 'ms');
  } catch (error) {
    console.log('❌ Lead processing failed:', error.message);
  }

  console.log('\n');

  // Test 2: Daily Brief Agent
  console.log('📰 Test 2: Daily Brief Agent');
  console.log('─'.repeat(50));
  try {
    const briefGenerator = new BriefGenerator();
    const briefResult = await briefGenerator.generateBrief({
      briefId: "brief-001",
      userId: "user-001",
      date: new Date(),
      sources: ["sales", "operations", "technical"],
      format: "markdown",
      includeTrends: true,
      includeRecommendations: true
    });
    
    console.log('✅ Daily brief generated successfully:');
    console.log('   Brief ID:', briefResult.briefId);
    console.log('   User ID:', briefResult.userId);
    console.log('   Title:', briefResult.title);
    console.log('   Format:', briefResult.format);
    console.log('   Processing Time:', briefResult.processingTime, 'ms');
  } catch (error) {
    console.log('❌ Daily brief generation failed:', error.message);
  }

  console.log('\n');

  // Test 3: Inbox Triage Agent
  console.log('📧 Test 3: Inbox Triage Agent');
  console.log('─'.repeat(50));
  try {
    const triageEngine = new TriageEngine();
    const triageResult = await triageEngine.triageMessage({
      messageId: "msg-001",
      sender: "customer@example.com",
      recipient: "support@company.com",
      subject: "URGENT: Production System Down",
      body: "Our production system is completely down and we need immediate assistance. This is affecting our customers.",
      timestamp: new Date(),
      priority: "urgent",
      category: "support",
      tags: ["urgent", "production"]
    });
    
    console.log('✅ Message triaged successfully:');
    console.log('   Message ID:', triageResult.messageId);
    console.log('   Category:', triageResult.category);
    console.log('   Confidence:', triageResult.confidence);
    console.log('   Suggested Handler:', triageResult.suggestedHandler);
    console.log('   Requires Human Review:', triageResult.requiresHumanReview);
    console.log('   Triage Reason:', triageResult.triageReason);
    console.log('   Processing Time:', triageResult.processingTime, 'ms');
  } catch (error) {
    console.log('❌ Message triage failed:', error.message);
  }

  console.log('\n');

  // Test 4: Inbox Triage - Normal Priority
  console.log('📧 Test 4: Inbox Triage Agent (Normal Priority)');
  console.log('─'.repeat(50));
  try {
    const triageEngine = new TriageEngine();
    const triageResult = await triageEngine.triageMessage({
      messageId: "msg-002",
      sender: "info@example.com",
      recipient: "sales@company.com",
      subject: "Product Information Request",
      body: "I would like to get more information about your AI solutions for enterprise.",
      timestamp: new Date(),
      priority: "normal",
      category: "sales",
      tags: ["inquiry", "product"]
    });
    
    console.log('✅ Message triaged successfully:');
    console.log('   Message ID:', triageResult.messageId);
    console.log('   Category:', triageResult.category);
    console.log('   Confidence:', triageResult.confidence);
    console.log('   Suggested Handler:', triageResult.suggestedHandler);
    console.log('   Requires Human Review:', triageResult.requiresHumanReview);
  } catch (error) {
    console.log('❌ Message triage failed:', error.message);
  }

  console.log('\n');
  console.log('🎉 All agent tests completed!');
  console.log('─────────────────────────────────────────────────────');
  console.log('Database persistence would normally store these results');
  console.log('in the PostgreSQL database for tracking and analysis.');
}

testAgents().catch(console.error);
