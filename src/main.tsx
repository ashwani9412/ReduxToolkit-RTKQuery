import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import darkTheme from "./theme/theme.ts";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />{" "}
        {/* Ensures theme background & text are applied globally */}
        <App />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
