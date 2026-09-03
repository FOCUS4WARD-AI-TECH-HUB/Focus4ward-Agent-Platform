import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Get,
  GoneException,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApprovalRequestSchema,
  ApprovalRequestService,
  ApprovalWorkflowService,
  ApprovalAlreadyDecidedError,
  ApprovalExpiredError,
  ApprovalNotFoundError,
} from '@f4w/approval-service';
import {
  type AuthenticatedRequest,
  OperationalAccessGuard,
  RequirePermissions,
} from './authentication';

@Controller('v1/approvals')
@UseGuards(OperationalAccessGuard)
export class ApprovalsController {
  constructor(
    private readonly requests: ApprovalRequestService,
    private readonly workflow: ApprovalWorkflowService,
  ) {}

  @Get()
  @RequirePermissions('approvals:read')
  async getPendingApprovals(
    @Query('userId') userId?: string,
    @Query('role') role?: string,
  ) {
    return this.requests.getPendingRequests({ userId, role });
  }

  @Get(':approvalId')
  @RequirePermissions('approvals:read')
  async getApproval(
    @Param('approvalId', new ParseUUIDPipe()) approvalId: string,
  ) {
    const request = await this.requests.getRequest(approvalId);
    if (!request) {
      throw new NotFoundException(
        `Approval request ${approvalId} does not exist`,
      );
    }
    const decision = await this.workflow.getDecision(approvalId);
    return { request, decision: decision ?? null };
  }

  @Post()
  @RequirePermissions('approvals:write')
  async createApproval(@Body() body: unknown) {
    const parsed = ApprovalRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({
        message: 'Invalid approval request',
        issues: parsed.error.issues,
      });
    }

    const approvalId = await this.requests.createRequest(parsed.data);
    return { approvalId };
  }

  @Post(':approvalId/approve')
  @RequirePermissions('approvals:write')
  async approve(
    @Param('approvalId', new ParseUUIDPipe()) approvalId: string,
    @Body() body: { comment?: string },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.decide(approvalId, 'APPROVED', body?.comment, request);
  }

  @Post(':approvalId/reject')
  @RequirePermissions('approvals:write')
  async reject(
    @Param('approvalId', new ParseUUIDPipe()) approvalId: string,
    @Body() body: { comment?: string },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.decide(approvalId, 'REJECTED', body?.comment, request);
  }

  private async decide(
    approvalId: string,
    decision: 'APPROVED' | 'REJECTED',
    comment: string | undefined,
    request: AuthenticatedRequest,
  ) {
    try {
      await this.workflow.submitDecision({
        approvalId,
        actor: request.principal.subject,
        decision,
        comment,
      });
      return { approvalId, decision };
    } catch (error) {
      if (error instanceof ApprovalNotFoundError) {
        throw new NotFoundException(error.message);
      }
      if (error instanceof ApprovalExpiredError) {
        throw new GoneException(error.message);
      }
      if (error instanceof ApprovalAlreadyDecidedError) {
        throw new ConflictException(error.message);
      }
      throw error;
    }
  }
}
