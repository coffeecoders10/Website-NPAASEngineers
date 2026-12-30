"use client";
import { Box, Container, Typography } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import EngineeringIcon from "@mui/icons-material/Engineering";
import HandymanIcon from "@mui/icons-material/Handyman";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import SectionFadeIn from "@/components/SectionFadeIn";
import SectionHeader from "@/components/ui/SectionHeader";

const reasons = [
  { Icon: VerifiedIcon, title: "Authorized Associates", desc: "Authorized Business Associates of Ashida Electronics Pvt Ltd." },
  { Icon: EngineeringIcon, title: "Specialist Engineers", desc: "Protection, application, testing and commissioning engineers on one team." },
  { Icon: HandymanIcon, title: "End-to-End Delivery", desc: "Supply, testing and commissioning handled by a single partner." },
  { Icon: SupportAgentIcon, title: "Application Support", desc: "Guidance on selecting and applying the right protection for your system." },
];

export default function WhyChooseUs() {
  return (
    <Box id="why-us" sx={{ py: { xs: 6, md: 8 }, bgcolor: "#F8F8F9" }}>
      <Container maxWidth="lg">
        <SectionHeader subtitle="Why Choose Us" title="Why NPAAS Engineers" />

        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" } }}>
          {reasons.map(({ Icon, title, desc }, idx) => (
            <SectionFadeIn key={title} delay={idx * 0.1} sx={{ textAlign: "center", px: 1 }}>
              <Icon sx={{ fontSize: 48, color: "primary.main", mb: 1.5 }} />
              <Typography variant="h6" color="text.primary" mb={1}>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {desc}
              </Typography>
            </SectionFadeIn>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
