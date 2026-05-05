import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  Tooltip,
  InputAdornment,
  Chip,
  Snackbar,
  Alert,
  Avatar,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import { useAppDispatch, useAppSelector } from "../../utils/stores/hooks.ts";
import {
  deleteProduct,
  fetchProducts,
  type Product,
  searchProducts,
  setSearchQuery,
} from "../../utils/stores/productSlice.ts";
import Table, { type Column } from "../../components/Table";
import PageLoader from "../../components/PageLoader";
import ConfirmDialog from "../../components/ConfirmDialog";

const HeaderBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: theme.spacing(2),
  },
}));

const HeaderTitle = styled(Typography)({
  fontWeight: 700,
});

const SearchPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
  borderRadius: "14px",
  background: theme.palette.background.paper,
  boxShadow: "0px 4px 20px #F2F2F2",
  border: `1px solid ${theme.palette.divider}`,
}));

const SearchIconWrapper = styled(SearchRoundedIcon)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

const ProductCellBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const ProductAvatar = styled(Avatar)({
  width: 44,
  height: 44,
  borderRadius: "10px",
});

const ProductTitle = styled(Typography)({
  fontWeight: 600,
});

const ProductBrand = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

const CategoryChip = styled(Chip)({
  backgroundColor: "#EAE8FF",
  color: "#6C63FF",
  fontWeight: 600,
  borderRadius: "8px",
});

const StockChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "stockValue",
})<{ stockValue: number }>(({ stockValue }) => ({
  backgroundColor:
    stockValue > 50
      ? "rgba(0,201,167,0.1)"
      : stockValue > 10
        ? "rgba(255,179,71,0.1)"
        : "rgba(255,107,107,0.1)",
  color: stockValue > 50 ? "#00C9A7" : stockValue > 10 ? "#FFB347" : "#FF6B6B",
  fontWeight: 600,
  borderRadius: "8px",
}));

const PriceTypography = styled(Typography)({
  fontWeight: 600,
});

const ViewIconButton = styled(IconButton)({ color: "#6C63FF" });
const EditIconButton = styled(IconButton)({ color: "#FFB347" });
const DeleteIconButton = styled(IconButton)({ color: "#FF6B6B" });

const StyledAlert = styled(Alert)({
  borderRadius: "10px",
});

const ProductList: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, total, loading, searchQuery } = useAppSelector(
    (state) => state.products,
  );

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const loadProducts = useCallback(() => {
    const skip = page * rowsPerPage;
    if (searchQuery.trim()) {
      dispatch(
        searchProducts({ query: searchQuery, limit: rowsPerPage, skip }),
      );
    } else {
      dispatch(fetchProducts({ limit: rowsPerPage, skip }));
    }
  }, [dispatch, page, rowsPerPage, searchQuery]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchQuery !== localSearch) {
        dispatch(setSearchQuery(localSearch));
        setPage(0);
      }
    }, 1000);

    return () => clearTimeout(handler);
  }, [localSearch, dispatch, searchQuery]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(e.target.value);
  };

  const handleDelete = async () => {
    if (deleteId === null) return;
    try {
      await dispatch(deleteProduct(deleteId)).unwrap();
      setSnackbar({
        open: true,
        message: "Product deleted successfully!",
        severity: "success",
      });
      setDeleteId(null);
    } catch {
      setSnackbar({
        open: true,
        message: "Failed to delete product.",
        severity: "error",
      });
    }
  };

  const columns: Column<Product>[] = [
      {
        id: "product",
        label: "Product",
        render: (product) => (
          <ProductCellBox>
            <ProductAvatar
              src={product.thumbnail}
              alt={product.title}
              variant="rounded"
            />
            <Box>
              <ProductTitle variant="body2">{product.title}</ProductTitle>
              <ProductBrand variant="caption">{product.brand}</ProductBrand>
            </Box>
          </ProductCellBox>
        ),
      },
      {
        id: "category",
        label: "Category",
        render: (product) => (
          <CategoryChip label={product.category} size="small" />
        ),
      },
      {
        id: "price",
        label: "Price",
        align: "right",
        render: (product) => (
          <PriceTypography variant="body2">
            ${product.price.toFixed(2)}
          </PriceTypography>
        ),
      },
      {
        id: "stock",
        label: "Stock",
        align: "right",
        render: (product) => (
          <StockChip
            label={product.stock}
            size="small"
            stockValue={product.stock}
          />
        ),
      },
      {
        id: "rating",
        label: "Rating",
        align: "right",
        render: (product) => (
          <Typography variant="body2">
            ⭐ {product.rating.toFixed(1)}
          </Typography>
        ),
      },
      {
        id: "actions",
        label: "Actions",
        align: "center",
        render: (product) => (
          <Box onClick={(e) => e.stopPropagation()}>
            <Tooltip title="View">
              <ViewIconButton
                size="small"
                onClick={() => navigate(`/products/${product.id}`)}
              >
                <VisibilityRoundedIcon fontSize="small" />
              </ViewIconButton>
            </Tooltip>
            <Tooltip title="Edit">
              <EditIconButton
                size="small"
                onClick={() => navigate(`/products/edit/${product.id}`)}
              >
                <EditRoundedIcon fontSize="small" />
              </EditIconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <DeleteIconButton
                size="small"
                onClick={() => setDeleteId(product.id)}
              >
                <DeleteRoundedIcon fontSize="small" />
              </DeleteIconButton>
            </Tooltip>
          </Box>
        ),
      },
    ];

  return (
    <Box>
      <HeaderBox>
        <HeaderTitle variant="h5">Products</HeaderTitle>
        <Button
          id="btn-add-product"
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => navigate("/products/add")}
        >
          Add Product
        </Button>
      </HeaderBox>
      <SearchPaper elevation={0}>
        <TextField
          id="input-search-product"
          fullWidth
          placeholder="Search products by name..."
          value={localSearch}
          onChange={handleSearchChange}
          size="small"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIconWrapper />
                </InputAdornment>
              ),
            },
          }}
        />
      </SearchPaper>
      {loading ? (
        <PageLoader message="Loading products..." />
      ) : (
        <Table<Product>
          columns={columns}
          data={items}
          total={total}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={setPage}
          onRowsPerPageChange={(newRows) => {
            setRowsPerPage(newRows);
            setPage(0);
          }}
          onRowClick={(row) => navigate(`/products/${row.id}`)}
          emptyMessage="No products found."
        />
      )}
      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <StyledAlert
          severity={snackbar.severity}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        >
          {snackbar.message}
        </StyledAlert>
      </Snackbar>
    </Box>
  );
};

export default ProductList;
