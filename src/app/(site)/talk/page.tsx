import { EnquirySection } from "@/components/enquiry";
import { enquiryContent } from "@/content/enquiry";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/talk", "Let’s talk", enquiryContent.lead);

export default function TalkPage() {
  return <EnquirySection />;
}
