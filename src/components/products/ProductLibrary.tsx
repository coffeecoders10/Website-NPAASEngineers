"use client";
import { useState } from "react";
import { Box, Button, Container, Dialog, DialogContent, IconButton, List, ListItemButton, ListItemText, TextField, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProductCard from "@/components/products/ProductCard";
import ProductImage from "@/components/products/ProductImage";
import { requestQuote } from "@/components/products/quote";
import { categories, getCategory, products } from "@/data/products";

export default function ProductLibrary({ category }: { category?: string }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const query = search.trim().toLowerCase();
  const visible = products.filter(
    (p) => (!category || p.category === category) && `${p.name} ${p.desc}`.toLowerCase().includes(query)
  );
  const selected = openIndex === null ? undefined : visible[openIndex];
  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length));

  const filters = [
    { href: "/products", label: "All Products", slug: undefined, count: products.length },
    ...categories.map((c) => ({
      href: `/products/${c.slug}`,
      label: c.name,
      slug: c.slug,
      count: products.filter((p) => p.category === c.slug).length,
    })),
  ];

  return (
    <>
      <Box sx={{ bgcolor: "primary.dark", color: "white", py: { xs: 5, md: 7 }, textAlign: "center" }}>
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: "2rem", md: "3rem" } }}>
          {category ? getCategory(category)?.name : "Product Library"}
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Box sx={{ display: "grid", gap: 4, gridTemplateColumns: { xs: "1fr", md: "260px 1fr" }, alignItems: "start" }}>
          <Box component="aside">
            <TextField label="Search products" size="small" fullWidth value={search} onChange={(e) => setSearch(e.target.value)} />
            <List>
              {filters.map((f) => (
                <ListItemButton key={f.href} component={Link} href={f.href} selected={f.slug === category}>
                  <ListItemText primary={f.label} />
                  <Typography variant="body2" color="text.secondary">
                    {f.count}
                  </Typography>
                </ListItemButton>
              ))}
            </List>
          </Box>

          <Box>
            {visible.length === 0 && <Typography color="text.secondary">No products match your search.</Typography>}
            <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" } }}>
              {visible.map((product, i) => (
                <ProductCard key={product.name} product={product} onOpen={() => setOpenIndex(i)} />
              ))}
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Gallery view of a single product */}
      <Dialog open={!!selected} onClose={() => setOpenIndex(null)} maxWidth="sm" fullWidth>
        {selected && (
          <DialogContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" color="text.primary">
                {selected.name}
              </Typography>
              <IconButton aria-label="Close" onClick={() => setOpenIndex(null)}>
                <CloseIcon />
              </IconButton>
            </Box>

            <ProductImage product={selected} height={320} />

            <Box display="flex" justifyContent="space-between" alignItems="center" my={1}>
              <IconButton aria-label="Previous product" onClick={() => step(-1)}>
                <ChevronLeftIcon />
              </IconButton>
              <Typography variant="body2" color="text.secondary">
                {openIndex! + 1} of {visible.length}
              </Typography>
              <IconButton aria-label="Next product" onClick={() => step(1)}>
                <ChevronRightIcon />
              </IconButton>
            </Box>

            <Typography variant="body1" color="text.secondary" mb={3}>
              {selected.desc}
            </Typography>
            <Button
              variant="contained"
              onClick={() => {
                setOpenIndex(null);
                if (!requestQuote(selected)) router.push("/#enquiry");
              }}
            >
              Request Quote
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
