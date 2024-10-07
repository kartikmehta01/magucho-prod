export type Pagination = {
  totalCount: number;
  totalPage: number;
  limit: number;
  currentPage: number;
};

export type PageParmsSlug = {
  params: {
    slug: string;
  };
};

export interface PageInfo {
  totalCount: number;
  totalPage: number;
  limit: number;
  currentPage: number;
}
export type PaginationWithoutArgs = {
  page?: number;
  pageSize?: number;
  limit?: number;
};
