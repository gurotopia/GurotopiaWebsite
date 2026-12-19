import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/configuration")({ component: ConfigurationPage });

function ConfigurationPage() {
  return <DocPage path="configuration.mdx" />;
}
