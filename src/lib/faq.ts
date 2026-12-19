export type FaqHref =
  | "/faq/format-not-a-member-of-std"
  | "/faq/openssl-header-missing"
  | "/faq/ssl-certificate-errors";

export interface FaqEntry {
  href: FaqHref;
  label: string;
}

export const FAQ_ENTRIES: readonly FaqEntry[] = [
  { href: "/faq/format-not-a-member-of-std", label: "format is not a member of std" },
  { href: "/faq/openssl-header-missing", label: "openssl/ssl.h is missing" },
  { href: "/faq/ssl-certificate-errors", label: "SSL Certificate Errors" },
];
