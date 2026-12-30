"use client";
import { Box, Chip, Container, Paper, Typography } from "@mui/material";
import SectionFadeIn from "@/components/SectionFadeIn";
import SectionHeader from "@/components/ui/SectionHeader";

// Mock projects: replace with completed work before publishing
const projects = [
  { title: "Substation Relay Retrofit", industry: "Power Utilities", voltage: "33 kV", scope: "Replacement of old relays with numerical relays, followed by testing and commissioning." },
  { title: "Control & Relay Panel Supply", industry: "Industrial Plants", voltage: "11 kV", scope: "Supply and commissioning of control and relay panels for incomer and feeder bays." },
  { title: "Substation Automation Upgrade", industry: "Infrastructure", voltage: "66 kV", scope: "Bay control units, gateway integration and SCADA configuration." },
];

export default function Projects() {
  return (
    <Box id="projects" sx={{ py: { xs: 6, md: 8 }, bgcolor: "#F8F8F9" }}>
      <Container maxWidth="lg">
        <SectionHeader subtitle="Projects" title="Sample Projects" />

        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" } }}>
          {projects.map((project, idx) => (
            <SectionFadeIn key={project.title} delay={idx * 0.1} sx={{ height: "100%" }}>
              <Paper variant="outlined" sx={{ p: 3, height: "100%", borderTop: 4, borderTopColor: "secondary.main" }}>
                <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                  <Chip size="small" label={project.industry} />
                  <Chip size="small" label={project.voltage} variant="outlined" />
                </Box>
                <Typography variant="h6" color="text.primary" mb={1}>
                  {project.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {project.scope}
                </Typography>
              </Paper>
            </SectionFadeIn>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
