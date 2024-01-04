import {
  BadRequestException,
  ExecutionContext,
  createParamDecorator,
} from '@nestjs/common';
import { Pagination } from './../helpers/pagination';

export interface PaginationQueryDecoratorOptions {
  limit: number;
  required: boolean;
}

const definition = (
  data: PaginationQueryDecoratorOptions,
  ctx: ExecutionContext,
): Pagination => {
  const request = ctx.switchToHttp().getRequest();
  const offset = request.query.offset;
  const limit = request.query.limit;
  const pagination = new Pagination(offset, limit);
  if (!pagination.hasPagination() && data.required) {
    throw new BadRequestException(
      'Pagination required. Both offset and limit should be passed on query params!',
    );
  }
  return pagination;
};

export const PaginationQuery = createParamDecorator(definition);
