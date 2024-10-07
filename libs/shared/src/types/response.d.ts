import { Pagination } from '@/types';

export type Response<T> = {
  addittionalData?: any;
  data?: T;
  pageInfo?: Pagination;
  statusCode: number;
  message?: string;
};
