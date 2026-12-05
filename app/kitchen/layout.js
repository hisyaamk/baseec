export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef0" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d0b" },
  ],
};

export default function KitchenLayout({ children }) {
  return <div className="kitchen-theme min-h-dvh bg-canvas text-ink">{children}</div>;
}
