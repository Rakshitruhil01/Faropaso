import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { TalkClose } from "@/components/enquiry";

/** Page order: hero, process, then a link to /talk. The team lives on /about. Work and services (with the FAQ) have their own routes. */
export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <Process scene />
      <TalkClose />
    </>
  );
}
