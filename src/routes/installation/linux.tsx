import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/installation/linux")({ component: LinuxPage });

function LinuxPage() {
  return <DocPage path="installation/linux.mdx" />;
}
