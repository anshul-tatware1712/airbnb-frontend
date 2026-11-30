import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface SearchPaginationProps {
  page: number;
  hasNext: boolean;
  hrefFor: (page: number) => string;
}

export function SearchPagination({ page, hasNext, hrefFor }: SearchPaginationProps) {
  if (page === 1 && !hasNext) return null;

  return (
    <Pagination>
      <PaginationContent>
        {page > 1 && (
          <PaginationItem>
            <PaginationPrevious href={hrefFor(page - 1)} />
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationLink href={hrefFor(page)} isActive>
            {page}
          </PaginationLink>
        </PaginationItem>
        {hasNext && (
          <PaginationItem>
            <PaginationNext href={hrefFor(page + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
