// app/page.tsx
import Box from "@mui/material/Box";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutUs from "@/components/sections/AboutUs";
import ServicesOffered from "@/components/sections/ServicesOffered";
import Inquiries from "@/components/sections/Inquiries";
import Products from "@/components/sections/Products";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Industries from "@/components/sections/Industries";
import Projects from "@/components/sections/Projects";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/ui/BackToTop";
import FloatingContacts from "@/components/ui/FloatingContacts";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function Page() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <LoadingSpinner />
      {/* <Topbar /> */}
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Products />
        <ServicesOffered />
        <WhyChooseUs />
        <Industries />
        <Projects />
        <Team />
        <Inquiries />
        <Contact />
      </main>
      <Footer />
      <FloatingContacts />
      <BackToTop />
    </Box>
  );
}
