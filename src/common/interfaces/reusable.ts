import { Pagination } from '@common/helpers/pagination';

export type Nullable<T> = T | null;

export interface PaginatedServiceResponse<T> {
  data: T[];
  total: number;
}

export interface QueryParams {
  pagination?: Pagination;
  organizationId?: number;
  evaluationCycleId?: number;
  orderBy?: unknown;
}
