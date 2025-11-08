import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  Button,
  Divider,
  CircularProgress,
  Rating,
  TextField,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { CurrencyRupee } from "@mui/icons-material";
import type { IProduct } from "../type/product";
import { useGetProductByIdQuery, useUpdateProductByIdMutation } from "../api/productApi";

function ProductDetailsPage() {
  const { id, type } = useParams<{ id: string; type: string }>();
  const navigate = useNavigate();
  const { data, isError, isLoading } = useGetProductByIdQuery(Number(id)); // useGetProductByIdQuery(Number(id));
  const [updateProductById] = useUpdateProductByIdMutation();
  const product: IProduct = data || ({} as IProduct);

  const [category, setCategory] = React.useState<string>(
    product.category || ""
  );
  const [price, setPrice] = React.useState<number | string>(
    product.price || ""
  );

  const handleSave = async () => {
    const payload: any = {
      id: Number(id),
      price: price,
      category: category,
    };
    try {
      await updateProductById(payload);
      // await useGetProductByIdQuery(Number(id))
    } catch (error) {
      console.error("Failed to save:", error);
    }
  };

  if (isLoading)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <CircularProgress />
      </Box>
    );

  if (isError || !product)
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <Typography variant="h5" color="error">
          Product not found
        </Typography>
        <Button sx={{ mt: 2 }} variant="contained" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </Box>
    );

  return (
    <Box sx={{ width: "100%", p: { xs: 2, sm: 4 } }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          mb: 3,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          {product.title.length > 40
            ? `${product.title.slice(0, 40)}` + "..."
            : product.title}
        </Typography>

        <Button
          variant="outlined"
          color="secondary"
          onClick={() => navigate(-1)}
          sx={{ mt: { xs: 2, sm: 0 } }}
        >
          ← Back
        </Button>
      </Box>

      {/* Product Details Section */}
      <Grid
        container
        spacing={3}
        sx={{
          alignItems: "flex-start",
          display: "flex",
        }}
      >
        {/* LEFT: Image */}
        <div>
          <Card
            sx={{
              bgcolor: "background.paper",
              borderRadius: 2,
              p: 2,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 0 15px rgba(123, 97, 255, 0.3)",
              },
            }}
          >
            <CardMedia
              component="img"
              image={product.image}
              alt={product.title}
              sx={{
                width: "100%",
                height: { xs: 250, md: 400 },
                objectFit: "contain",
                borderRadius: 2,
              }}
            />
          </Card>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              bgcolor: "background.paper",
              borderRadius: 2,
              border: "1px solid #30363d",
              p: 3,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 0 15px rgba(123, 97, 255, 0.3)",
              },
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 600, color: "text.primary" }}
            >
              {product.title}
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "text.secondary", lineHeight: 1.6 }}
            >
              {product.description}
            </Typography>

            <Divider sx={{ my: 2, borderColor: "#30363d" }} />

            <Box sx={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "text.secondary" }}
                >
                  Price
                </Typography>
                {type === "edit" ? (
                  <TextField
                    id="outlined-basic"
                    defaultValue={product.price}
                    // value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    label="Price"
                    variant="outlined"
                  />
                ) : (
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "primary.main" }}
                  >
                    <CurrencyRupee
                      fontSize="small"
                      sx={{ verticalAlign: "middle" }}
                    />
                    {product.price}
                  </Typography>
                )}
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "text.secondary" }}
                >
                  Category
                </Typography>
                {type === "edit" ? (
                  <TextField
                    id="outlined-basic"
                    defaultValue={product.category}
                    // value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    label="Category"
                    variant="outlined"
                  />
                ) : (
                  <Typography
                    variant="h6"
                    sx={{
                      textTransform: "capitalize",
                      color: "text.primary",
                    }}
                  >
                    {product.category}
                  </Typography>
                )}
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "text.secondary" }}
                >
                  Rating
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    textTransform: "capitalize",
                    color: "text.primary",
                  }}
                >
                  <Rating
                    name="half-rating-read"
                    defaultValue={product?.rating?.rate || 0}
                    precision={0.5}
                    readOnly
                  />
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 2, borderColor: "#30363d" }} />

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                mt: 2,
              }}
            >
              {type === "edit" ? (
                <Button
                  variant="contained"
                  color="primary"
                  disabled={product.price === price}
                  onClick={handleSave}
                >
                  Save
                </Button>
              ) : (
                <Button variant="contained" color="primary">
                  Add to Cart
                </Button>
              )}
              {type !== "edit" && (
                <Button variant="outlined" color="secondary">
                  Buy Now
                </Button>
              )}
            </Box>
          </Box>
        </div>
      </Grid>
    </Box>
  );
}

export default ProductDetailsPage;
