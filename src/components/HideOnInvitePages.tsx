"use client";

import { usePathname } from "next/navigation";

/** Pages that already end with their own enquiry invitation (or are the form itself). */
const OWN_INVITE = ["/talk", "/work-we-do", "/services"];

/** Hides footer enquiry prompts where they would repeat the page's own closing invitation. */
export function HideOnInvitePages({ children }: { children: React.ReactNode }) {
  const path = usePathname() ?? "";
  if (OWN_INVITE.some((p) => path === p || path.startsWith(`${p}/`))) return null;
  return <>{children}</>;
}
