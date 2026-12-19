import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/faq/format-not-a-member-of-std")({
  component: FormatErrorPage,
});

function FormatErrorPage() {
  return <DocPage path="faq/format-not-a-member-of-std.mdx" />;
}
