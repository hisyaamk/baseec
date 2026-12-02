import { notFound } from "next/navigation";
import ContentEditor from "../ContentEditor";

const titles = {
  project: "Projects",
  teams: "Teams",
  "pricing-plans": "Pricing Plans",
};

export const dynamicParams = false;
export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef0" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d0b" },
  ],
};

export function generateStaticParams() {
  return Object.keys(titles).map((section) => ({ section }));
}

export async function generateMetadata({ params }) {
  const { section } = await params;
  if (!Object.hasOwn(titles, section)) notFound();
  return {
    title: `${titles[section]} | Baseec Kitchen`,
    description: "Manage the Baseec Tech landing page",
  };
}

export default async function KitchenSectionPage({ params }) {
  const { section } = await params;
  if (!Object.hasOwn(titles, section)) notFound();
  return <ContentEditor key={section} sectionId={section} />;
}
