import React from "react";
import {
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
} from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import EditIcon from "@mui/icons-material/Edit";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import CategoryIcon from "@mui/icons-material/Category";
import { useNavigate } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
  isDelete: (isDelete: boolean, id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isDelete }) => {
  const navigate = useNavigate();

  const handleClick = (id: number) => {
    console.log("View details for product ID:", product.id);
    navigate(`/product/${id}`);
    // You can use react-router's useNavigate hook here to navigate to the details page
  };

  const handleDelete = (id: number) => {
    // setState is asynchronous — reading `deleteClick` immediately here
    // will still give the previous value. Call isDelete with the
    // intended value (true) directly instead of the stale state.
    isDelete(true, id);
  }

  const handleEditClick = (id: number, type: string) => {
    console.log("View details for product ID: and type:", product.id, type);
    navigate(`/product/${id}/${type}`);
    // You can use react-router's useNavigate hook here to navigate to the details page
  };
  return (
    <Card
      sx={{
        bgcolor: "background.paper",
        border: "1px solid #30363d",
        borderRadius: 2,
        height: "100%",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 0 15px rgba(123, 97, 255, 0.3)",
        },
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height="150"
          width="200"
          image={product.image}
          alt={product.title}
          sx={{ objectFit: "contain", bgcolor: "#0d1117" }}
        />
        <CardContent>
          <Typography
            gutterBottom
            variant="h6"
            sx={{ fontWeight: 600, textAlign: "left" }}
          >
            {product.title.length > 25
              ? `${product.title.substring(0, 27)}...`
              : product.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1, minHeight: "40px", textAlign: "left" }}
          >
            {product.description.length > 60
              ? `${product.description.substring(0, 57)}...`
              : product.description}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: 600, color: "primary.main" }}
            >
              <CurrencyRupeeIcon
                sx={{ fontSize: "16px", verticalAlign: "middle" }}
              />
              {Number(product.price)}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                textTransform: "capitalize",
              }}
            >
              <CategoryIcon
                sx={{ fontSize: "14px", verticalAlign: "middle", mr: 0.5 }}
              />
              {product.category}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>

      <CardActions sx={{ justifyContent: "space-between", px: 1, pb: 1 }}>
        <Button
          size="small"
          color="primary"
          onClick={() => handleClick(product.id)}
        >
          <RemoveRedEyeIcon />
        </Button>
        <Button
          size="small"
          color="warning"
          onClick={() => handleDelete(product.id)}
        >
          <DeleteIcon />
        </Button>
        <Button
          size="small"
          color="secondary"
          onClick={() => handleEditClick(product.id, "edit")}
        >
          <EditIcon />
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
