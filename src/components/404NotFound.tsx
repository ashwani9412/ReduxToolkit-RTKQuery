import { Box, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MotionBox = motion(Box);
const MotionTypography = motion(Typography);

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Floating Gradient Orbs */}
      <MotionBox
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(123,97,255,0.3), transparent 70%)",
          top: "10%",
          left: "15%",
          filter: "blur(50px)",
        }}
        animate={{
          x: [0, 20, -20, 0],
          y: [0, -15, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <MotionBox
        sx={{
          position: "absolute",
          width: 250,
          height: 250,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(0,188,212,0.2), transparent 70%)",
          bottom: "10%",
          right: "10%",
          filter: "blur(60px)",
        }}
        animate={{
          x: [0, -30, 30, 0],
          y: [0, 20, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Glowing 404 Text */}
      <MotionTypography
        variant="h1"
        sx={{
          fontSize: { xs: "5rem", md: "10rem" },
          fontWeight: 700,
          color: "primary.main",
          textShadow: "0 0 30px rgba(123,97,255,0.6)",
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        404
      </MotionTypography>

      {/* Subtext */}
      <MotionTypography
        variant="h2"
        sx={{
          mt: 2,
          color: "text.primary",
          fontWeight: 500,
          fontSize: { xs: "1.2rem", md: "1.8rem" },
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Lost in the dark?
      </MotionTypography>

      <MotionTypography
        variant="body1"
        sx={{
          mt: 1,
          mb: 4,
          color: "text.secondary",
          maxWidth: 500,
          px: 2,
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        The page you’re looking for has drifted away into the void. But don’t
        worry — you can always find your way back home.
      </MotionTypography>

      {/* Return Home Button */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate("/dashboard")}
          sx={{
            px: 4,
            py: 1.2,
            fontWeight: 600,
            fontSize: "1rem",
            borderRadius: 3,
            boxShadow: "0 0 20px rgba(123, 97, 255, 0.4)",
            "&:hover": {
              boxShadow: "0 0 25px rgba(123, 97, 255, 0.8)",
            },
          }}
        >
          Take Me Home
        </Button>
      </motion.div>

      {/* Floating Sparkles */}
      {[...Array(10)].map((_, i) => (
        <MotionBox
          key={i}
          sx={{
            position: "absolute",
            width: 4,
            height: 4,
            borderRadius: "50%",
            backgroundColor: "#7b61ff",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: 0.8,
            filter: "blur(1px)",
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.8, 0.2, 0.8],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </Box>
  );
};

export default NotFoundPage;
