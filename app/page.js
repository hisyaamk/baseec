import MonveoLanding from "./components/monveo/MonveoLanding";
import { getContent } from "../lib/content";
import "./monveo.css";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getContent();
  return <MonveoLanding content={content || {}} />;
}
