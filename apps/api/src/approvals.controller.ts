import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { DemoApprovalService } from '@f4w/approval-service';

@Controller('v1/approvals')
export class ApprovalsController {
  private approvalService: DemoApprovalService;

  constructor() {
    this.approvalService = new DemoApprovalService();
  }

  @Get()
  getPendingApprovals() {
    return this.approvalService.getPendingApprovals();
  }

  @Get(':approvalId')
  getApproval(@Param('approvalId') approvalId: string) {
    return this.approvalService.getApproval(approvalId);
  }

  @Post(':approvalId/approve')
  approve(
    @Param('approvalId') approvalId: string,
    @Body() body: { approver: string; reason?: string }
  ) {
    return this.approvalService.approve(approvalId, body.approver, body.reason);
  }

  @Post(':approvalId/reject')
  reject(
    @Param('approvalId') approvalId: string,
    @Body() body: { approver: string; reason?: string }
  ) {
    return this.approvalService.reject(approvalId, body.approver, body.reason);
  }

  @Post()
  createApproval(@Body() body: {
    runId: string;
    agentId: string;
    requester: string;
    reason: string;
    expiresAt?: string;
  }) {
    return this.approvalService.createApproval({
      runId: body.runId,
      agentId: body.agentId,
      requester: body.requester,
      reason: body.reason,
      expiresAt: body.expiresAt ? new Date(body.expiresAt) : undefined,
    });
  }
}
