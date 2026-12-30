"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Box, Button, Container, Link, MenuItem, Paper, TextField, Typography } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SectionFadeIn from "@/components/SectionFadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import { QUOTE_EVENT, QUOTE_STORAGE_KEY, type Quote } from "@/components/products/quote";

const primaryEmail = "pravintalekar@npaasengineers.com";
const ccEmail = "npaasengineers@gmail.com";

const topics = [
  "Protection Relays",
  "Control & Relay Panels",
  "Substation Automation",
  "Testing & Commissioning",
  "Other",
];

const emptyForm = {
  name: "",
  company: "",
  phone: "",
  email: "",
  topic: "",
  product: "",
  message: "",
};

export default function Inquiries() {
  const [form, setForm] = useState(emptyForm);

  // "Request Quote" sends an event on this page, or saves the choice in
  // sessionStorage when clicked in the product library
  useEffect(() => {
    const select = (quote: Quote) => setForm((prev) => ({ ...prev, ...quote }));
    const handleSelect = (e: Event) => select((e as CustomEvent<Quote>).detail);

    const saved = sessionStorage.getItem(QUOTE_STORAGE_KEY);
    if (saved) {
      sessionStorage.removeItem(QUOTE_STORAGE_KEY);
      select(JSON.parse(saved));
    }

    window.addEventListener(QUOTE_EVENT, handleSelect);
    return () => window.removeEventListener(QUOTE_EVENT, handleSelect);
  }, []);

  const field = (key: keyof typeof emptyForm) => ({
    name: key,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value })),
    fullWidth: true,
  });

  // No backend yet: open the visitor's email app with the enquiry filled in
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Enquiry from ${form.name}${form.topic ? ` - ${form.topic}` : ""}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Enquiry about: ${form.topic}`,
      `Product: ${form.product}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${primaryEmail}?cc=${ccEmail}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Box
      id="enquiry"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: 64,
        backgroundImage: "url('/img/hero.jpg')",
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.55)",
        },
      }}
    >
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        <SectionHeader subtitle="Get In Touch" title="Send Us An Enquiry" light />

        <SectionFadeIn>
          <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 3, md: 4 } }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
              <TextField label="Name" required {...field("name")} />
              <TextField label="Company" {...field("company")} />
              <TextField label="Phone" type="tel" required {...field("phone")} />
              <TextField label="Email" type="email" required {...field("email")} />
              <TextField label="Enquiry about" select {...field("topic")}>
                {topics.map((topic) => (
                  <MenuItem key={topic} value={topic}>
                    {topic}
                  </MenuItem>
                ))}
              </TextField>
              <TextField label="Product" {...field("product")} />
              <TextField
                label="Your requirement"
                multiline
                minRows={4}
                required
                {...field("message")}
                sx={{ gridColumn: "1 / -1" }}
              />
            </Box>

            <Box textAlign="center" mt={3}>
              <Button type="submit" variant="contained" color="primary" size="large" endIcon={<SendIcon />}>
                Send Enquiry
              </Button>
              <Typography variant="body2" color="text.secondary" mt={2}>
                This opens your email app. You can also write to us at{" "}
                <Link href={`mailto:${primaryEmail}`}>{primaryEmail}</Link> or{" "}
                <Link href={`mailto:${ccEmail}`}>{ccEmail}</Link>.
              </Typography>
            </Box>
          </Paper>
        </SectionFadeIn>
      </Container>
    </Box>
  );
}
