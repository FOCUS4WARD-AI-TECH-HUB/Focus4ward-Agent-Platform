import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Request, Response } from 'express';

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const request = context.getRequest<Request>();
    const response = context.getResponse<Response>();
    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const value =
      exception instanceof HttpException ? exception.getResponse() : undefined;
    const requestId = request.header('x-request-id') || randomUUID();
    const message = extractMessage(value, statusCode);

    response.setHeader('x-request-id', requestId);
    response.status(statusCode).json({
      statusCode,
      code: HttpStatus[statusCode] || 'ERROR',
      message,
      requestId,
      ...(typeof value === 'object' && value !== null && 'issues' in value
        ? { details: value.issues }
        : {}),
    });
  }
}

function extractMessage(value: unknown, statusCode: number): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value !== null && 'message' in value) {
    const message = value.message;
    if (typeof message === 'string') return message;
    if (Array.isArray(message)) return message.join(', ');
  }
  return statusCode >= 500 ? 'Internal server error' : 'Request failed';
}
