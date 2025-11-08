import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import { ProductionQuantityLimits } from "@mui/icons-material";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  drawerWidth: number;
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
}

export default function Sidebar({
  drawerWidth,
  mobileOpen,
  handleDrawerToggle,
}: SidebarProps) {

  const drawerContent = (
    <Box>
      <Toolbar />
      <List>
        <ListItemButton
          component={NavLink}
          to={"/dashboard"}
          sx={{
            "&:hover": {
              backgroundColor: (theme) => theme.palette.primary.main + "20",
            },
          }}
        >
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>
        
        <ListItemButton
          component={NavLink}
          to={"/products"}
          sx={{
            "&:hover": {
              backgroundColor: (theme) => theme.palette.primary.main + "20",
            },
          }}
        >
          <ListItemIcon>
            <ProductionQuantityLimits />
          </ListItemIcon>
          <ListItemText primary="Product" />
        </ListItemButton>

        <ListItemButton
          component={NavLink}
          to={"/users"}
          sx={{
            "&:hover": {
              backgroundColor: (theme) => theme.palette.primary.main + "20",
            },
          }}
        >
          <ListItemIcon>
            <PeopleIcon />
          </ListItemIcon>
          <ListItemText primary="Users" />
        </ListItemButton>


      </List>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            height: "calc(100%)", // ensures full height minus appbar
            backgroundColor: (theme) => theme.palette.background.paper,
            borderRight: "1px solid #30363d",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          [`& .MuiDrawer-paper`]: {
            boxSizing: "border-box",
            width: { sm: drawerWidth }, flexShrink: { sm: 0 },
            backgroundColor: (theme) => theme.palette.background.paper,
            color: (theme) => theme.palette.text.primary,
            borderRight: "1px solid #30363d",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
