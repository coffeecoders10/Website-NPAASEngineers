import { Box } from "@mui/material";
import Image from "next/image";
import { getCategory, type Product } from "@/data/products";

export default function ProductImage({ product, height }: { product: Product; height: number }) {
  const Icon = getCategory(product.category)!.Icon;

  return (
    <Box sx={{ position: "relative", height, display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "background.default" }}>
      {product.image ? (
        <Image src={product.image} alt={product.name} fill style={{ objectFit: "contain" }} />
      ) : (
        <Icon sx={{ fontSize: height * 0.45, color: "primary.main" }} />
      )}
    </Box>
  );
}
