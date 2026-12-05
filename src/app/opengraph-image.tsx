import { ogConfig } from "@/lib/seo/og-config";
import { renderSocialImage } from "@/lib/seo/og";

export const alt = ogConfig.alt;
export const size = ogConfig.size;
export const contentType = ogConfig.contentType;

export default function Image() {
  return renderSocialImage();
}
