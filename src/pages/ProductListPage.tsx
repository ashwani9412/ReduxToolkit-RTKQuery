import React from "react";
import {
  Box,
  Typography,
  Button,
  CardActions,
  TextField,
  InputAdornment,
} from "@mui/material";
import ProductCard from "../components/Card"; // make sure path is correct
import type { IProduct } from "../type/product";
import Modal from "@mui/material/Modal";
import Paginations from "../components/Pagination";
import {
  useDeleteProductByIdMutation,
  useGetProductsQuery,
} from "../api/productApi";
import SearchIcon from "@mui/icons-material/Search";

function ProductListPage() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const { data, error, isLoading } = useGetProductsQuery();
  const [deleteProduct] = useDeleteProductByIdMutation();
  const [searchValue, setSerachValue] = React.useState("");

  const [open, setOpen] = React.useState(false);
  const [productId, setProductId] = React.useState<number | null>(0);

  const products: IProduct[] = data?.products || [];
  const totalItems = data?.total || products.length || 0; // Total number of items for pagination

  const filteredProducts = React.useMemo(() => {
    if (!searchValue.trim()) return products;
    return products?.filter((item: any) => {
      if (
        item.category.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.description.toLowerCase().includes(searchValue.toLowerCase())
      )
        return item;
    });
  }, [products, searchValue]);

  // Compute the slice of products to display for the current page
  const startIndex = page * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  let displayedProducts = filteredProducts?.slice(startIndex, endIndex);

  const handleChangePage = (
    _event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    console.log(newPage, "newPage");
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleClose = () => setOpen(false);

  const handleGetPopValue = (openPopUp: boolean, id: number) => {
    setOpen(openPopUp);
    setProductId(id);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteProduct(id).unwrap();
      setOpen(false);
    } catch (error) {
      console.log("Error deleting product:", error);
    }
  };

  if (error) {
    return <Typography>Error loading products</Typography>;
  }

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ width: "100%" }}>
      {/* Header */}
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
          Product List
        </Typography>

        {/* 🔍 Search Box */}
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search products..."
          onChange={(e) => {
            setSerachValue(e.target.value);
            setPage(0);
          }} // you'll add this state
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
          sx={{
            mt: { xs: 2, sm: 0 },
            width: { xs: "100%", sm: "200px" },
            backgroundColor: "background.paper",
            borderRadius: 1,
          }}
        />
      </Box>
      <Box sx={{ width: "100%" }}>
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
          }}
        >
          {displayedProducts?.map((product: any) => (
            <div key={product.id}>
              <ProductCard product={product} isDelete={handleGetPopValue} />
            </div>
          ))}
        </Box>
      </Box>
      {open && (
        <div>
          <Modal
            keepMounted
            open={open}
            onClose={handleClose}
            aria-labelledby="keep-mounted-modal-title"
            aria-describedby="keep-mounted-modal-description"
          >
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 400,
                bgcolor: "background.paper",
                border: "2px solid #000",
                boxShadow: 24,
                p: 4,
              }}
            >
              <Typography
                id="keep-mounted-modal-title"
                variant="h6"
                component="h2"
              >
                Are you sure you want to delete this product?
              </Typography>
              <CardActions
                sx={{ justifyContent: "space-between", px: 3, pb: 1, mt: 2 }}
              >
                <Button
                  size="small"
                  color="warning"
                  onClick={() => {
                    if (productId !== null) {
                      handleDelete(productId);
                    }
                  }}
                >
                  Delete
                </Button>
                <Button size="small" color="secondary" onClick={handleClose}>
                  No
                </Button>
              </CardActions>
            </Box>
          </Modal>
        </div>
      )}
      <Paginations
        handleChangePage={handleChangePage}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
        totalPages={totalItems}
        page={page}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
}

export default ProductListPage;
