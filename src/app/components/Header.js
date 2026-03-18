"use client";

import { useState, useContext } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { ThemeModeContext } from "../providers";
import { navItems } from "../data";

export default function Header() {
  const { mode, toggleDarkMode } = useContext(ThemeModeContext);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Adjust for header height
        behavior: "smooth",
      });
      setDrawerOpen(false); // Close drawer on mobile after click
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: 1100,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        bgcolor: mode === "light" ? "#ffffff" : "#1a1a1a",
        color: mode === "light" ? "#111" : "#fff",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Logo */}
          <Box sx={{ fontWeight: "bold", fontSize: "20px", cursor: "pointer" }}>
            Portfolio
          </Box>

          {/* Desktop Menu */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}>
            {navItems.map((item) => (
              <Button
                key={item}
                onClick={() => handleScroll(item.toLowerCase())}
                sx={{
                  color: mode === "light" ? "#111" : "#fff",
                  fontWeight: 600,
                  ml: 2,
                }}
              >
                {item}
              </Button>
            ))}

            {/* Dark Mode Toggle */}
            {/* <IconButton
              onClick={toggleDarkMode}
              sx={{ color: mode === "light" ? "#111" : "#fff", ml: 2 }}
            >
              {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton> */}
          </Box>

          {/* Mobile Menu Icon */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton onClick={() => setDrawerOpen(true)}>
              <MenuIcon sx={{ color: mode === "light" ? "#111" : "#fff" }} />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Drawer for Mobile */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box
          sx={{ width: 250 }}
          role="presentation"
          onClick={() => setDrawerOpen(false)}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
            }}
          >
            <Typography variant="h6">Menu</Typography>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider />
          <List>
            {navItems.map((item) => (
              <ListItem key={item} disablePadding>
                <ListItemButton onClick={() => handleScroll(item.toLowerCase())}>
                  <ListItemText primary={item} />
                </ListItemButton>
              </ListItem>
            ))}
            {/* <ListItem disablePadding>
              <ListItemButton onClick={toggleDarkMode}>
                <ListItemText
                  primary={mode === "light" ? "Dark Mode" : "Light Mode"}
                />
              </ListItemButton>
            </ListItem> */}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
