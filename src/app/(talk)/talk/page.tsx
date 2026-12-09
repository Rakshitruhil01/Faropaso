import { enquiryContent } from "@/content/enquiry";
import { pageMetadata } from "@/lib/seo";
import { TalkPage } from "@/components/onda/talk/TalkPage";

export const metadata = pageMetadata("/talk", "Let’s talk", enquiryContent.lead);

export default function Page() {
  return <TalkPage />;
}
