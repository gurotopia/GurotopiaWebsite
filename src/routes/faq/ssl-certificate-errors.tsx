import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/faq/ssl-certificate-errors")({
  component: SslCertificateErrorsPage,
});

function SslCertificateErrorsPage() {
  return <DocPage path="faq/ssl-certificate-errors.mdx" />;
}
