import Box from "@mui/material/Box";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/ui/BackToTop";
import FloatingContacts from "@/components/ui/FloatingContacts";

export default function ProductsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingContacts />
      <BackToTop />
    </Box>
  );
}
