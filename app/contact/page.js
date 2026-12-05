import ContactExperience from "./ContactExperience";
import { getContent } from "../../lib/content";
import "../monveo.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact · Baseec Tech",
  description: "Contact Baseec Tech by email, project brief form, or reach the team on WhatsApp.",
};

export default async function ContactPage() {
  const content = await getContent();

  return (
    <ContactExperience
      team={content?.team || []}
      projectCount={content?.projects?.length || 3}
    />
  );
}
