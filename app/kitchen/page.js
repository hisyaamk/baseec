import ContentEditor from "./ContentEditor";

export const metadata = {
  title: "Kitchen | Baseec Tech",
  description: "Manage the Baseec Tech landing page",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0e110e" },
  ],
};

export default function KitchenPage() {
  return <ContentEditor />;
}
