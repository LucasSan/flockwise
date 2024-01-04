import { BadRequestException } from '@nestjs/common';
import { LooseObject } from './../interfaces/looseObject.interface';

export interface PaginationResponse<T> {
  data: T[];
  total: number;
}

function parseNumber(value: number | string | undefined): number | undefined {
  return value !== undefined ? parseInt(value.toString()) : undefined;
}

export class Pagination {
  private total: number | null;

  constructor(
    public readonly offset: number | string | undefined,
    public readonly limit: number | string | undefined,
  ) {
    const hasPagination = this.offset !== undefined || this.limit !== undefined;
    this.offset = parseNumber(offset);
    this.limit = parseNumber(limit);
    const limitMissing = hasPagination && this.limit === undefined;
    const offsetMissing = hasPagination && this.offset === undefined;
    if (limitMissing || offsetMissing) {
      throw new BadRequestException('Both offset and limit should be passed!');
    }
    if (
      hasPagination &&
      ((this.offset !== undefined && isNaN(this.offset)) ||
        (this.limit !== undefined && isNaN(this.limit)))
    ) {
      throw new BadRequestException('Both offset and limit should be numbers!');
    }
    this.total = null;
  }

  setTotal(total: number): void {
    if (this.total !== null) {
      throw new Error('Total already set!');
    }
    this.total = total;
  }

  hasPagination(): boolean {
    return this.offset !== undefined && this.limit !== undefined;
  }

  formatResponse<T>(data: T[]): PaginationResponse<T> {
    if (this.hasPagination() && this.total === null) {
      throw new Error('Total not set!');
    }
    return {
      data: data,
      total: this.total ? this.total : 0,
    };
  }

  addPaginationToQuery(query: LooseObject): LooseObject {
    if (this.hasPagination()) {
      query.offset = this.offset;
      query.limit = this.limit;
    }
    return query;
  }
}
