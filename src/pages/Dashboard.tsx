import {
  Box,
  Card,
  CardContent,
  Typography,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion"; // for animation
import { useNavigate } from "react-router-dom";
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';

function Dashboard() {
  const theme = useTheme();
  const navigate = useNavigate()
  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          background: theme.palette.background.default,
          display: { md: "flex", lg:'flex', sm: "grid" },
          px: {md: 4, sm: 2 },
          py: { md: 6, sm: 2 },
          gap: { md: 4, sm: 4 },
          justifyContent: "center",
          backgroundImage:
            "radial-gradient(circle at top left, rgba(123,97,255,0.15), transparent 60%), radial-gradient(circle at bottom right, rgba(0,188,212,0.15), transparent 60%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card
            sx={{
              width: {sm: 150, md: 380},
              cursor: 'pointer',
              borderRadius: 3,
              boxShadow: "0 0 20px rgba(123,97,255,0.3)",
              backgroundColor: theme.palette.background.paper,
            }}
            onClick={() => {navigate("/products")}}
          >
            <CardContent>
              <Typography
                variant="h4"
                align="center"
                gutterBottom
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  mb: 3,
                }}
              ></Typography>

              <Box
                component="form"
                sx={{
                  gap: 3,
                  display: "flex",
                }}
              >
                <div><InventoryIcon/></div>
                <div>Product</div>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card
            sx={{
              width: {sm: 150, md: 380},
              cursor: 'pointers',
              mt: {md: 0, sm: 2, xs: 2},
              borderRadius: 3,
              boxShadow: "0 0 20px rgba(123,97,255,0.3)",
              backgroundColor: theme.palette.background.paper,
            }}
            onClick={() => {navigate("/users")}}
          >
            <CardContent>
              <Typography
                variant="h4"
                align="center"
                gutterBottom
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  mb: 3,
                }}
              ></Typography>

              <Box
                component="form"
                sx={{
                  display: "flex",
                  gap: 3,
                }}
              >
                <div><PeopleIcon/></div>
                <div>Users</div>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Box>
    </>
  );
}

export default Dashboard;
