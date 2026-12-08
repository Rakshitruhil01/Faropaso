import { Services, servicesCopy } from "@/components/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services", "Services", servicesCopy.intro);

/** Same services block that used to sit on the homepage, on its own route. */
export default function ServicesPage() {
  return <Services />;
}
