import { createTheme } from "@mui/material";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7b61ff",
    },
    secondary: {
      main: "#00bcd4",
    },
    warning: {
      main: "#e91414ff",
    },
    background: {
      default: "#0d1117",
      paper: "#161b22",
    },
    text: {
      primary: "#e6edf3",
      secondary: "#8b949e",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica Neue', sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "2.5rem",
      color: "#e6edf3",
    },
    h2: {
      fontWeight: 600,
      fontSize: "1.8rem",
    },
    body1: {
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 0 10px rgba(123, 97, 255, 0.5)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#161b22",
          border: "1px solid #30363d",
          transition: "transform 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
          },
        },
      },
    },
  },
});

export default darkTheme;
