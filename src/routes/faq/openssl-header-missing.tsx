import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/faq/openssl-header-missing")({
  component: OpenSslHeaderMissingPage,
});

function OpenSslHeaderMissingPage() {
  return <DocPage path="faq/openssl-header-missing.mdx" />;
}
