/**
 * Verified public contact details, in one place. Every surface (footer, contact components, structured data)
 * reads from here and renders an optional field only when it holds a real value.
 *
 * Owner: add `phone`, `whatsapp` or `address` ONLY when they are confirmed and approved for publication.
 * Leave them `null` until then; nothing else needs to change.
 */
export interface ContactConfig {
  email: string;
  /** Display label and dialable href for a verified business phone number. */
  phone: { label: string; href: string } | null;
  /** Full https://wa.me/... link for a verified WhatsApp business number. */
  whatsapp: string | null;
  /** Verified postal address, one line per entry. */
  address: string[] | null;
  /** Where every "Start a Project" action leads. */
  contactPage: string;
}

export const contactConfig: ContactConfig = {
  email: "hello.faropaso@gmail.com",
  phone: null,
  whatsapp: null,
  address: null,
  contactPage: "/talk",
};
