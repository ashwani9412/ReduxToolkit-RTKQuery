import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { Box, Typography } from "@mui/material";
import { useGetUsersQuery } from "../api/userApi";
import type { IUser } from "../type/user";

interface Column {
  id: keyof IUser | "name.firstname" | "name.lastname" | "address.city";
  label: string;
  minWidth?: number;
  align?: "right";
  format?: (value: number) => string;
  accessor?: (row: IUser) => string;
}
const columns: readonly Column[] = [
  {
    id: "name.firstname",
    label: "First Name",
    minWidth: 150,
    accessor: (row) => row.name.firstname,
  },
  {
    id: "name.lastname",
    label: "Last Name",
    minWidth: 120,
    accessor: (row) => row.name.lastname,
  },
  { id: "email", label: "Email", minWidth: 100, accessor: (row) => row.email },
  {
    id: "address.city",
    label: "City",
    minWidth: 100,
    accessor: (row) => row.address.city,
  },
  { id: "phone", label: "Phone", minWidth: 100, accessor: (row) => row.phone },
];

export default function UserListPage() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const { data, isError, isLoading } = useGetUsersQuery();
  const usersDate: IUser[] = data || [];
  console.log(data, "usersdata", isLoading, isError);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (isError) {
    return <Typography>Error loading users</Typography>;
  }

  return (
    <Box sx={{ width: "100%", p: 0 }}>
      <Box
        sx={{
          display: "flex",
          position: "relative",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
          flexWrap: "wrap",
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: 600, color: "text.primary" }}
        >
          Users List
        </Typography>
      </Box>
      <Paper
        sx={{
          width: "100%",
          overflow: "hidden",
          bgcolor: "background.paper",
          borderRadius: "2px shadowed",
          justifyContent: "center",
          alignItems: "center",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 0 15px rgba(123, 97, 255, 0.3)",
          },
        }}
      >
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead
              sx={{
                bgcolor: "background.paper",
                borderRadius: "2px solid #d1dae6ff",
                justifyContent: "center",
                alignItems: "center",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 0 15px rgba(123, 97, 255, 0.3)",
                },
              }}
            >
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {(usersDate || [])
                ?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => {
                  return (
                    <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                      {columns.map((column) => (
                        <TableCell
                          key={column.id}
                          align={column.align}
                          style={{ minWidth: column.minWidth }}
                        >
                          {column.accessor
                            ? column.accessor(row)
                            : (row as any)[column.id]}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={usersDate.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
}
