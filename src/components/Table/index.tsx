import type { ReactNode } from "react";
import {
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";

export interface Column<T> {
  id: string;
  label: string;
  align?: "inherit" | "left" | "center" | "right" | "justify";
  render?: (row: T) => ReactNode;
}

interface GenericTableProps<T> {
  columns: Column<T>[];
  data: T[];
  total: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (newPage: number) => void;
  onRowsPerPageChange: (newRowsPerPage: number) => void;
  onRowClick?: (row: T) => void;
  emptyMessage?: string;
}

const TableWrapper = styled(Paper)(({ theme }) => ({
  borderRadius: "14px",
  background: theme.palette.background.paper,
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
  border: `1px solid ${theme.palette.divider}`,
  overflow: "hidden",
}));

const StyledTableContainer = styled(TableContainer)({
  overflowX: "auto",
});

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  transition: "background 0.2s ease",
  "&:hover": {
    backgroundColor: theme.palette.action?.hover || "rgba(108,99,255,0.04)",
  },
}));

const EmptyTableCell = styled(TableCell)({
  paddingTop: "48px",
  paddingBottom: "48px",
  textAlign: "center",
});

const EmptyTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

const StyledTablePagination = styled(TablePagination)(({ theme }) => ({
  borderTop: `1px solid ${theme.palette.divider}`,
  ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows": {
    color: theme.palette.text.secondary,
  },
}));

function Table<T extends { id: string | number }>({
  columns,
  data,
  total,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onRowClick,
  emptyMessage = "No data found.",
}: GenericTableProps<T>) {
  return (
    <TableWrapper elevation={0}>
      <StyledTableContainer>
        <MuiTable>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.id} align={col.align || "left"}>
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <EmptyTableCell colSpan={columns.length}>
                  <EmptyTypography variant="body1">
                    {emptyMessage}
                  </EmptyTypography>
                </EmptyTableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <StyledTableRow
                  key={row.id}
                  hover
                  onClick={() => onRowClick?.(row)}
                  sx={{ cursor: onRowClick ? "pointer" : "default" }}
                >
                  {columns.map((col) => (
                    <TableCell key={col.id} align={col.align || "left"}>
                      {col.render ? col.render(row) : (row as never)[col.id]}
                    </TableCell>
                  ))}
                </StyledTableRow>
              ))
            )}
          </TableBody>
        </MuiTable>
      </StyledTableContainer>
      <StyledTablePagination
        count={total}
        page={page}
        onPageChange={(_, newPage) => onPageChange(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) =>
          onRowsPerPageChange(parseInt(e.target.value, 10))
        }
        rowsPerPageOptions={[5, 10, 20]}
      />
    </TableWrapper>
  );
}

export default Table;
