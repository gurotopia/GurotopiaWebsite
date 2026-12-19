import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/installation/windows")({ component: WindowsPage });

function WindowsPage() {
  return <DocPage path="installation/windows.mdx" />;
}
