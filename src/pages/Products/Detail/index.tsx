import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  Grid,
  Divider,
  Rating,
  styled,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import { useAppDispatch, useAppSelector } from "../../../utils/stores/hooks.ts";
import {
  clearCurrentProduct,
  fetchProductById,
} from "../../../utils/stores/productSlice.ts";
import PageLoader from "../../../components/PageLoader";

const HeaderBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(3),
}));

const BackButton = styled(Button)({
  color: "#3D3D4E",
  fontWeight: 600,
  "&:hover": {
    backgroundColor: "#F4F4F6",
  },
});

const DetailPaper = styled(Paper)({
  borderRadius: "20px",
  background: "#FFFFFF",
  border: "1px solid #EDEDF2",
  boxShadow: "0 4px 6px -1px #F0F0F5, 0 10px 40px -4px #EBEBF5",
  overflow: "hidden",
});

const ImageBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100%",
  background: "#F8F7FF",
  position: "relative",
  border: "3px solid #EDEDF2",
  borderRadius: theme.shape.borderRadius,
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    backgroundImage: "none",
    pointerEvents: "none",
  },
}));

const MainImage = styled("img")({
  maxWidth: "100%",
  maxHeight: 300,
  objectFit: "contain",
  borderRadius: "12px",
  filter: "drop-shadow(0 8px 24px #E0E0EB)",
  position: "relative",
  zIndex: 1,
});

const InfoWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
}));

const TagsWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
  flexWrap: "wrap",
}));

const StyledCategoryChip = styled(Chip)({
  backgroundColor: "#EAE8FF",
  color: "#5B52E0",
  fontWeight: 600,
  borderRadius: "8px",
  fontSize: "0.75rem",
  letterSpacing: "0.02em",
});

const StyledBrandChip = styled(Chip)({
  borderColor: "#D8D8E8",
  color: "#6B6B80",
  borderRadius: "8px",
  fontWeight: 500,
  fontSize: "0.75rem",
});

const ProductTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  color: "#1A1A2E",
  marginBottom: theme.spacing(1),
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
}));

const RatingWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

const RatingText = styled(Typography)({
  color: "#8E8EA0",
  fontWeight: 500,
  fontSize: "0.875rem",
});

const PriceWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(3),
}));

const PriceText = styled(Typography)({
  fontWeight: 800,
  color: "#5B52E0",
  letterSpacing: "-0.03em",
});

const DiscountChip = styled(Chip)({
  backgroundColor: "#E5F9F6",
  color: "#00A882",
  fontWeight: 700,
  borderRadius: "8px",
  fontSize: "0.75rem",
});

const StyledDivider = styled(Divider)(({ theme }) => ({
  borderColor: "#F0F0F5",
  marginBottom: theme.spacing(3),
}));

const DescriptionText = styled(Typography)(({ theme }) => ({
  color: "#5A5A6E",
  lineHeight: 1.75,
  marginBottom: theme.spacing(3),
  fontSize: "0.95rem",
}));

const StockCategoryWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(4),
  padding: theme.spacing(2.5),
  borderRadius: "14px",
  backgroundColor: "#F6F6FB",
  border: "1px solid #EBEBF5",
}));

const LabelText = styled(Typography)({
  color: "#9A9AB0",
  fontWeight: 500,
  fontSize: "0.72rem",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  display: "block",
  marginBottom: "2px",
});

const EditButton = styled(Button)({
  backgroundColor: "#5B52E0",
  borderRadius: "10px",
  fontWeight: 600,
  textTransform: "none",
  boxShadow: "0 4px 14px #D0CDFF",
  "&:hover": {
    backgroundColor: "#4B43D0",
    boxShadow: "0 6px 20px #C0BCFF",
  },
});

const ValueText = styled(Typography)({
  fontWeight: 700,
  color: "#1A1A2E",
});

const CategoryText = styled(Typography)({
  fontWeight: 700,
  textTransform: "capitalize",
  color: "#1A1A2E",
});

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentProduct: product, loading } = useAppSelector(
    (state) => state.products,
  );

  useEffect(() => {
    if (id) dispatch(fetchProductById(Number(id)));
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [id, dispatch]);

  if (loading || !product)
    return <PageLoader message="Loading product details..." />;

  return (
    <Box>
      <HeaderBox>
        <BackButton
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate("/products")}
        >
          Back to Products
        </BackButton>
        <EditButton
          variant="contained"
          startIcon={<EditRoundedIcon />}
          onClick={() => navigate(`/products/edit/${product.id}`)}
        >
          Edit Product
        </EditButton>
      </HeaderBox>

      <DetailPaper elevation={0}>
        <Grid container>
          <Grid size={{ xs: 12, md: 5 }}>
            <ImageBox>
              <MainImage src={product.thumbnail} alt={product.title} />
            </ImageBox>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <InfoWrapper>
              <TagsWrapper>
                <StyledCategoryChip label={product.category} size="small" />
                {product.brand && (
                  <StyledBrandChip
                    label={product.brand}
                    size="small"
                    variant="outlined"
                  />
                )}
              </TagsWrapper>

              <ProductTitle variant="h4">{product.title}</ProductTitle>

              <RatingWrapper>
                <Rating
                  value={product.rating}
                  precision={0.1}
                  readOnly
                  size="small"
                  sx={{
                    "& .MuiRating-iconFilled": { color: "#F59E0B" },
                    "& .MuiRating-iconEmpty": { color: "#D8D8E8" },
                  }}
                />
                <RatingText variant="body2">
                  ({product.rating.toFixed(1)})
                </RatingText>
              </RatingWrapper>

              <PriceWrapper>
                <PriceText variant="h4">${product.price.toFixed(2)}</PriceText>
                {product.discountPercentage > 0 && (
                  <DiscountChip
                    label={`-${product.discountPercentage.toFixed(0)}%`}
                    size="small"
                  />
                )}
              </PriceWrapper>

              <StyledDivider />

              <DescriptionText variant="body1">
                {product.description}
              </DescriptionText>

              <StockCategoryWrapper>
                <Box>
                  <LabelText variant="caption">Stock</LabelText>
                  <ValueText variant="h6">{product.stock}</ValueText>
                </Box>
                <Box>
                  <LabelText variant="caption">Category</LabelText>
                  <CategoryText variant="h6">{product.category}</CategoryText>
                </Box>
              </StockCategoryWrapper>
            </InfoWrapper>
          </Grid>
        </Grid>
      </DetailPaper>
    </Box>
  );
};

export default ProductDetail;
