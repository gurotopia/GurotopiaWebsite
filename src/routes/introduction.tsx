import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/docs/doc-page";

export const Route = createFileRoute("/introduction")({ component: IntroductionPage });

function IntroductionPage() {
  return <DocPage path="index.mdx" />;
}
