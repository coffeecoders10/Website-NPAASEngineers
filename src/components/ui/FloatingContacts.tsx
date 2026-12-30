"use client";
import { Box, Fab, Tooltip } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const contacts = [
  { label: "WhatsApp us", href: "https://wa.me/919967580544", Icon: WhatsAppIcon, color: "#25D366" },
  { label: "Call us", href: "tel:+919967580544", Icon: PhoneIcon, color: "#20648A" },
  { label: "Email us", href: "mailto:pravintalekar@npaasengineers.com", Icon: EmailIcon, color: "#13425C" },
];

export default function FloatingContacts() {
  return (
    // Sits above the back-to-top button (bottom: 30, 40px tall)
    <Box sx={{ position: "fixed", bottom: 82, right: 30, zIndex: 999, display: "flex", flexDirection: "column", gap: 1.5 }}>
      {contacts.map(({ label, href, Icon, color }) => (
        <Tooltip key={label} title={label} placement="left">
          <Fab
            size="small"
            aria-label={label}
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            sx={{ bgcolor: color, color: "white", "&:hover": { bgcolor: color, filter: "brightness(1.15)" } }}
          >
            <Icon fontSize="small" />
          </Fab>
        </Tooltip>
      ))}
    </Box>
  );
}
