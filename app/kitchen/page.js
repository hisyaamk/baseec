import ContentEditor from "./ContentEditor";

export const metadata = {
  title: "Kitchen | Baseec Tech",
  description: "Manage the Baseec Tech landing page",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef0" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d0b" },
  ],
};

export default function KitchenPage() {
  return <ContentEditor />;
}
