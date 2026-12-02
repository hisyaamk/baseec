import Pipeline from "./Pipeline";

export const metadata = {
  title: "Pipeline | Baseec Kitchen",
  description: "Lead and call center CRM workspace",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef0" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d0b" },
  ],
};

export default function KitchenPage() {
  return <Pipeline />;
}
