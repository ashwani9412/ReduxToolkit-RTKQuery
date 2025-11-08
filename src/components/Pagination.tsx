import * as React from "react";
import TablePagination from "@mui/material/TablePagination";

interface PaginationProps {
  handleChangePage: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => void;
  handleChangeRowsPerPage: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  totalPages: number; // This will be used as count in TablePagination
  page: number;
  rowsPerPage: number;
}

export default function Paginations({
  handleChangePage,
  totalPages,
  handleChangeRowsPerPage,
  page,
  rowsPerPage,
}: PaginationProps) {
  return (
    <TablePagination
      component="div"
      count={totalPages}
      page={page}
      onPageChange={handleChangePage}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
    />
  );
}
