import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { OndaPage } from "@/components/onda/OndaPage";

/** Home: Hello, statement, work, what you bring, services, process, team, engagement, FAQ and the brief. Copy is in src/content/home.ts. */
export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <OndaPage />
    </>
  );
}
