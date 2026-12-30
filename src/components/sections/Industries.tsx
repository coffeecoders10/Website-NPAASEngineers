"use client";
import { Box, Container, Paper, Typography } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import ApartmentIcon from "@mui/icons-material/Apartment";
import SolarPowerIcon from "@mui/icons-material/SolarPower";
import SectionFadeIn from "@/components/SectionFadeIn";
import SectionHeader from "@/components/ui/SectionHeader";

// Mock content: confirm or replace with the industries actually served
const industries = [
  { Icon: BoltIcon, name: "Power Utilities", desc: "Protection and automation for transmission and distribution substations." },
  { Icon: PrecisionManufacturingIcon, name: "Industrial Plants", desc: "Relays and panels for process industries and manufacturing units." },
  { Icon: ApartmentIcon, name: "Infrastructure", desc: "Power protection for metro, airport and commercial facilities." },
  { Icon: SolarPowerIcon, name: "Renewable Energy", desc: "Protection and control for solar and wind pooling substations." },
];

export default function Industries() {
  return (
    <Box id="industries" sx={{ py: { xs: 6, md: 8 }, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        <SectionHeader subtitle="Industries" title="Industries We Serve" />

        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" } }}>
          {industries.map(({ Icon, name, desc }, idx) => (
            <SectionFadeIn key={name} delay={idx * 0.1} sx={{ height: "100%" }}>
              <Paper variant="outlined" sx={{ p: 3, height: "100%", textAlign: "center" }}>
                <Icon sx={{ fontSize: 48, color: "primary.main", mb: 1.5 }} />
                <Typography variant="h6" color="text.primary" mb={1}>
                  {name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {desc}
                </Typography>
              </Paper>
            </SectionFadeIn>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
