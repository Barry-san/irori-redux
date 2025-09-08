//internal function
export function getPagination({
  pageNumber,
  itemCount,
  pageSize,
}: {
  pageNumber: number;
  itemCount: number;
  pageSize: number;
}) {
  const currentPage = pageNumber;
  let totalPages = Math.ceil(itemCount / pageSize);
  if (totalPages === 0) totalPages = 1;
  const isLastPage = pageNumber === totalPages;

  return { currentPage, isLastPage, totalPages };
}
