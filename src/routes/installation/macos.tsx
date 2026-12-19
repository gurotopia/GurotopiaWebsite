import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/installation/macos")({ component: MacOSPage });

function MacOSPage() {
  return <DocPage path="installation/macos.mdx" />;
}
