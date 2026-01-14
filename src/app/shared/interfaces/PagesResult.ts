export interface PagesResult<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasForward: boolean;
  hasPrevious: boolean;
}
