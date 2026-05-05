import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import { useAppDispatch, useAppSelector } from "../../../utils/stores/hooks.ts";
import {
  clearCurrentProduct,
  createProduct,
  fetchProductById,
  updateProduct,
} from "../../../utils/stores/productSlice.ts";
import ConfirmDialog from "../../../components/ConfirmDialog";

const LoaderContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  paddingTop: theme.spacing(10),
  paddingBottom: theme.spacing(10),
}));

const StyledProgress = styled(CircularProgress)({
  color: "#6C63FF",
});

const HeaderBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const BackButton = styled(Button)({
  color: "#5A5A7A",
  "&:hover": {
    backgroundColor: "#F4F4F6",
  },
});

const HeaderTitle = styled(Typography)({
  fontWeight: 700,
  color: "#1A1A2E",
});

const FormPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: "16px",
  background: "#FFFFFF",
  border: "1px solid #EDEDF2",
  boxShadow: "0 4px 6px -1px #F0F0F5, 0 10px 40px -4px #EBEBF5",
  maxWidth: 700,
}));

const ActionsWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "flex-end",
  marginTop: theme.spacing(1),
}));

const CancelButton = styled(Button)({
  borderColor: "#EBEBF5",
  color: "#5A5A7A",
  "&:hover": {
    borderColor: "#D9D9DF",
    backgroundColor: "#F8F8FA",
  },
});

const StyledAlert = styled(Alert)({
  borderRadius: "10px",
});

interface ProductFormData {
  title: string;
  description: string;
  price: string;
  category: string;
  brand: string;
}

const initialForm: ProductFormData = {
  title: "",
  description: "",
  price: "",
  category: "",
  brand: "",
};

const ProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentProduct, loading } = useAppSelector((state) => state.products);

  const [form, setForm] = useState<ProductFormData>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    if (isEdit && id) {
      dispatch(fetchProductById(Number(id)))
        .unwrap()
        .then((product) => {
          setForm({
            title: product.title || "",
            description: product.description || "",
            price: String(product.price || ""),
            category: product.category || "",
            brand: product.brand || "",
          });
        })
        .catch(() => {
          console.error("Error");
        });
    }
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [isEdit, id, dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setConfirmOpen(true);
  };

  const handleConfirmSubmit = async () => {
    setConfirmOpen(false);
    setSubmitting(true);

    try {
      const payload = {
        title: form.title,
        description: form.description,
        price: parseFloat(form.price),
        category: form.category,
        brand: form.brand,
      };

      if (isEdit && id) {
        await dispatch(
          updateProduct({ id: Number(id), data: payload }),
        ).unwrap();
        setSnackbar({
          open: true,
          message: "Product updated successfully!",
          severity: "success",
        });
      } else {
        await dispatch(createProduct(payload)).unwrap();
        setSnackbar({
          open: true,
          message: "Product created successfully!",
          severity: "success",
        });
      }

      setTimeout(() => navigate("/products"), 1500);
    } catch {
      setSnackbar({
        open: true,
        message: `Failed to ${isEdit ? "update" : "create"} product.`,
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (isEdit && loading && !currentProduct) {
    return (
      <LoaderContainer>
        <StyledProgress />
      </LoaderContainer>
    );
  }

  return (
    <Box>
      <HeaderBox>
        <BackButton
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate("/products")}
        >
          Back
        </BackButton>
        <HeaderTitle variant="h5">
          {isEdit ? "Edit Product" : "Add Product"}
        </HeaderTitle>
      </HeaderBox>

      <FormPaper elevation={0}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <TextField
                id="input-product-title"
                name="title"
                label="Product Title"
                fullWidth
                required
                value={form.title}
                onChange={handleChange}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                id="input-product-description"
                name="description"
                label="Description"
                fullWidth
                required
                multiline
                rows={4}
                value={form.description}
                onChange={handleChange}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                id="input-product-price"
                name="price"
                label="Price ($)"
                type="number"
                fullWidth
                required
                value={form.price}
                onChange={handleChange}
                slotProps={{ htmlInput: { min: 0, step: 0.01 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                id="input-product-category"
                name="category"
                label="Category"
                fullWidth
                value={form.category}
                onChange={handleChange}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                id="input-product-brand"
                name="brand"
                label="Brand"
                fullWidth
                value={form.brand}
                onChange={handleChange}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <ActionsWrapper>
                <CancelButton
                  variant="outlined"
                  onClick={() => navigate("/products")}
                >
                  Cancel
                </CancelButton>
                <Button
                  id="btn-submit-product"
                  type="submit"
                  variant="contained"
                  startIcon={
                    submitting ? (
                      <CircularProgress size={18} sx={{ color: "#fff" }} />
                    ) : (
                      <SaveRoundedIcon />
                    )
                  }
                  disabled={
                    submitting ||
                    !form.title ||
                    !form.description ||
                    !form.price
                  }
                >
                  {isEdit ? "Update Product" : "Create Product"}
                </Button>
              </ActionsWrapper>
            </Grid>
          </Grid>
        </form>
      </FormPaper>
      <ConfirmDialog
        open={confirmOpen}
        title={isEdit ? "Confirm Update" : "Confirm Creation"}
        message={`Are you sure you want to ${isEdit ? "update" : "create"} this product?`}
        confirmLabel={isEdit ? "Update" : "Create"}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmOpen(false)}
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

export default ProductForm;
