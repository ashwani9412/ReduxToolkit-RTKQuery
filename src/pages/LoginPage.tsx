import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion"; // for animation
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const theme = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e:any) => {
    e.preventDefault();
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    alert(`Logging in as: ${username}`);
    navigate('/dashboard')
  };

  const fillAdmin = () => {
    setUsername("admin");
    setPassword("admin123");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: theme.palette.background.default,
        display: "flex",
        alignItems: "center",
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
            width: 380,
            borderRadius: 3,
            boxShadow: "0 0 20px rgba(123,97,255,0.3)",
            backgroundColor: theme.palette.background.paper,
          }}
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
            >
              Welcome!
            </Typography>

            <Box
              component="form"
              onSubmit={handleLogin}
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <motion.div
                whileFocus={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                <TextField
                  label="Username"
                  variant="outlined"
                  fullWidth
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  InputLabelProps={{ style: { color: theme.palette.text.secondary } }}
                  InputProps={{
                    style: { color: theme.palette.text.primary },
                  }}
                />
              </motion.div>

              <motion.div
                whileFocus={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                <TextField
                  label="Password"
                  variant="outlined"
                  type="password"
                  fullWidth
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputLabelProps={{ style: { color: theme.palette.text.secondary } }}
                  InputProps={{
                    style: { color: theme.palette.text.primary },
                  }}
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{
                    py: 1.2,
                    fontWeight: 600,
                    fontSize: "1rem",
                    borderRadius: "8px",
                    transition: "all 0.3s ease",
                    boxShadow: "0 0 10px rgba(123,97,255,0.4)",
                    "&:hover": {
                      boxShadow: "0 0 20px rgba(123,97,255,0.6)",
                    },
                  }}
                >
                  Login
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  type="button"
                  variant="outlined"
                  color="secondary"
                  fullWidth
                  onClick={fillAdmin}
                  sx={{
                    py: 1.1,
                    fontWeight: 600,
                    fontSize: "1rem",
                    borderRadius: "8px",
                    borderColor: theme.palette.secondary.main,
                    color: theme.palette.secondary.main,
                    "&:hover": {
                      backgroundColor: theme.palette.secondary.main,
                      color: "#fff",
                    },
                  }}
                >
                  Fill Admin
                </Button>
              </motion.div>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}

export default LoginPage;
