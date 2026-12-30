"use client";
import { useState, useEffect } from "react";
import {
  AppBar,
  Box,
  Button,
  Collapse,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  MenuItem,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { categories } from "@/data/products";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Products", id: "products" },
  { label: "Services", id: "services" },
  { label: "Industries", id: "industries" },
  { label: "Projects", id: "projects" },
  { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
];

const productLinks = [
  { label: "All Products", href: "/products" },
  ...categories.map((c) => ({ label: c.name, href: `/products/${c.slug}` })),
];

const navButtonSx = {
  color: "white",
  fontWeight: 500,
  fontSize: "0.95rem",
  "&:hover": { color: "secondary.main" },
  transition: "color 0.3s",
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (pathname !== "/") {
      router.push(id === "home" ? "/" : `/#${id}`);
    } else if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          zIndex: 1100,
          transition: "background 0.4s, backdrop-filter 0.4s, box-shadow 0.4s",
          bgcolor: scrolled ? "rgba(22, 76, 104, 0.55)" : "primary.main",
          backdropFilter: scrolled ? "blur(16px) saturate(1.6)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(1.6)" : "none",
          boxShadow: scrolled ? "0 2px 24px 0 rgba(0,0,0,0.18)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.12)" : "none",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ py: 0.5 }}>
            {/* Brand */}
            <Typography
              variant="h5"
              sx={{ fontFamily: "var(--font-saira), sans-serif", fontWeight: 700, color: "white", flexShrink: 0 }}
            >
              NPAAS ENGINEERS
            </Typography>

            {/* Spacer */}
            <Box sx={{ flex: 1 }} />

            {/* Desktop nav links - right aligned */}
            <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 0.5 }}>
              {navLinks.map((link) =>
                link.id === "products" ? (
                  // Opens on hover or keyboard focus
                  <Box
                    key={link.id}
                    sx={{
                      position: "relative",
                      "&:hover > .products-menu, &:focus-within > .products-menu": { visibility: "visible", opacity: 1 },
                    }}
                  >
                    <Button component={Link} href="/products" endIcon={<ExpandMoreIcon />} sx={navButtonSx}>
                      {link.label}
                    </Button>
                    <Paper
                      className="products-menu"
                      elevation={6}
                      sx={{ position: "absolute", top: "100%", left: 0, minWidth: 250, py: 1, visibility: "hidden", opacity: 0, transition: "all 0.2s" }}
                    >
                      {productLinks.map((item) => (
                        <MenuItem
                          key={item.href}
                          component={Link}
                          href={item.href}
                          selected={pathname === item.href}
                          onClick={(e: React.MouseEvent<HTMLElement>) => e.currentTarget.blur()}
                          sx={{ color: "text.primary" }}
                        >
                          {item.label}
                        </MenuItem>
                      ))}
                    </Paper>
                  </Box>
                ) : (
                  <Button key={link.id} onClick={() => scrollToSection(link.id)} sx={navButtonSx}>
                    {link.label}
                  </Button>
                )
              )}
            </Box>

            {/* Mobile hamburger */}
            <Box sx={{ display: { xs: "flex", lg: "none" } }}>
              <IconButton onClick={() => setMobileOpen(true)} sx={{ color: "white" }}>
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280, bgcolor: "#164C68" } }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h5" sx={{ fontFamily: "var(--font-saira), sans-serif", fontWeight: 700, color: "white" }}>
            NPAAS <Box component="span" color="secondary.main">Engineers</Box>
          </Typography>
          <IconButton onClick={() => setMobileOpen(false)} sx={{ color: "white" }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {navLinks.map((link) =>
            link.id === "products" ? (
              <Box key={link.id}>
                <ListItemButton onClick={() => setProductsOpen((open) => !open)} aria-expanded={productsOpen} sx={{ color: "white" }}>
                  <ListItemText primary={link.label} />
                  {productsOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                </ListItemButton>
                <Collapse in={productsOpen}>
                  <List disablePadding>
                    {productLinks.map((item) => (
                      <ListItemButton
                        key={item.href}
                        component={Link}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        sx={{ color: "white", pl: 4 }}
                      >
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </Box>
            ) : (
              <ListItemButton key={link.id} onClick={() => scrollToSection(link.id)} sx={{ color: "white" }}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            )
          )}
        </List>
      </Drawer>
    </>
  );
}
