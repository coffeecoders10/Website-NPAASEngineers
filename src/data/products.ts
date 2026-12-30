import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import FactoryIcon from "@mui/icons-material/Factory";

// Placeholder catalogue. Edit this file to add real categories and products:
// the home page, header dropdown and product library all read from it.

export const categories = [
  { slug: "protection-relays", name: "Protection Relays", Icon: ElectricBoltIcon },
  { slug: "control-relay-panels", name: "Control & Relay Panels", Icon: DashboardCustomizeIcon },
  { slug: "substation-automation", name: "Substation Automation", Icon: FactoryIcon },
];

export type Product = {
  name: string;
  category: string; // category slug
  desc: string;
  image?: string; // e.g. "/img/products/feeder-relay.jpg"
};

export const products: Product[] = [
  { category: "protection-relays", name: "Feeder Protection Relay", desc: "Placeholder: overcurrent and earth fault protection for feeders." },
  { category: "protection-relays", name: "Transformer Protection Relay", desc: "Placeholder: differential protection for power transformers." },
  { category: "protection-relays", name: "Motor Protection Relay", desc: "Placeholder: thermal and fault protection for motors." },
  { category: "protection-relays", name: "Line Distance Relay", desc: "Placeholder: distance protection for transmission lines." },
  { category: "protection-relays", name: "Busbar Protection Relay", desc: "Placeholder: differential protection for busbars." },
  { category: "control-relay-panels", name: "Feeder Control Panel", desc: "Placeholder: control and protection panel for feeder bays." },
  { category: "control-relay-panels", name: "Transformer Control Panel", desc: "Placeholder: control and protection panel for transformer bays." },
  { category: "control-relay-panels", name: "Capacitor Bank Panel", desc: "Placeholder: protection panel for capacitor banks." },
  { category: "control-relay-panels", name: "Line Control Panel", desc: "Placeholder: control and protection panel for line bays." },
  { category: "substation-automation", name: "Bay Control Unit", desc: "Placeholder: bay level control and monitoring." },
  { category: "substation-automation", name: "RTU / Gateway", desc: "Placeholder: data collection and remote communication." },
  { category: "substation-automation", name: "SCADA System", desc: "Placeholder: substation monitoring and control software." },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
