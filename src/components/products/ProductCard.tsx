"use client";
import { Box, Button, Card, CardActionArea, CardActions, CardContent, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import ProductImage from "@/components/products/ProductImage";
import { requestQuote } from "@/components/products/quote";
import { getCategory, type Product } from "@/data/products";

export default function ProductCard({ product, onOpen }: { product: Product; onOpen?: () => void }) {
  const router = useRouter();

  const content = (
    <>
      <ProductImage product={product} height={160} />
      <CardContent>
        <Typography variant="overline" color="secondary.main">
          {getCategory(product.category)?.name}
        </Typography>
        <Typography variant="h6" color="text.primary" mb={1}>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.desc}
        </Typography>
      </CardContent>
    </>
  );

  return (
    <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ flex: 1 }}>
        {onOpen ? <CardActionArea onClick={onOpen}>{content}</CardActionArea> : content}
      </Box>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          variant="outlined"
          onClick={() => {
            if (!requestQuote(product)) router.push("/#enquiry");
          }}
        >
          Request Quote
        </Button>
      </CardActions>
    </Card>
  );
}
