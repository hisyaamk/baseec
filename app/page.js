import StudioHome from "./components/studio/StudioHome";
import { getContent } from "../lib/content";
import "./studio.css";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getContent();

  return (
    <StudioHome
      projects={content?.projects || []}
      team={content?.team || []}
      plans={content?.plans || []}
    />
  );
}
