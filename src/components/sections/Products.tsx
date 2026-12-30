"use client";
import { useState } from "react";
import { Box, Button, Container, Tab, Tabs } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import SectionFadeIn from "@/components/SectionFadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import { categories, products } from "@/data/products";

const PREVIEW_COUNT = 6;

export default function Products() {
  const [active, setActive] = useState("all");

  // "All" shows the first two of each category; the rest live in the library
  const visible =
    active === "all"
      ? categories.flatMap((c) => products.filter((p) => p.category === c.slug).slice(0, 2))
      : products.filter((p) => p.category === active);

  return (
    <Box id="products" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#F8F8F9" }}>
      <Container maxWidth="lg">
        <SectionHeader subtitle="Our Products" title="Product Catalogue" />

        <Box textAlign="center" mb={3}>
          <Button
            component={Link}
            href={active === "all" ? "/products" : `/products/${active}`}
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
          >
            See All Products
          </Button>
        </Box>

        <Tabs
          value={active}
          onChange={(_, value: string) => setActive(value)}
          variant="scrollable"
          allowScrollButtonsMobile
          sx={{ mb: 4, "& .MuiTabs-list": { justifyContent: { md: "center" } } }}
        >
          <Tab label="All" value="all" />
          {categories.map((c) => (
            <Tab key={c.slug} label={c.name} value={c.slug} />
          ))}
        </Tabs>

        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
          }}
        >
          {visible.slice(0, PREVIEW_COUNT).map((product) => (
            <SectionFadeIn key={product.name} sx={{ height: "100%" }}>
              <ProductCard product={product} />
            </SectionFadeIn>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
