import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Box } from "@mui/material";

const drawerWidth = 240;

function Layout({children}: {children: React.ReactNode}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      {/* Navbar */}
      <Navbar drawerWidth={drawerWidth} onMenuClick={handleDrawerToggle} />

      {/* Sidebar */}
      <Sidebar
        drawerWidth={drawerWidth}
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
      />

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          position: 'relative',
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: {sm: `calc(100% - 64px)`},
          mt: { xs: "56px", sm: "64px" }, // space for navbar
          ml: { sm: `${drawerWidth}px` },
          mr: { sm: `${250}px` },
          px: { xs: 2, sm: 3 }, // small internal padding
          py: 2,
          boxSizing: "border-box",
          overflowX: "hidden",
          overflowY: "auto",
        }}
      >
        {children} {/* 👈 renders the nested route here */}
      </Box>
    </Box>
  );
}

export default Layout;
