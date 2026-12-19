import { getDoc } from "@/lib/docs";
import { getMDXComponents } from "@/components/mdx";
import { OverviewContainer } from "@/components/layout/overview-container";
import { NotFound } from "@/components/layout/not-found";

interface DocPageProps {
  /** path relative to content/docs, e.g. "installation/windows.mdx" */
  path: string;
}

export function DocPage({ path }: DocPageProps) {
  const doc = getDoc(path);
  if (!doc) return <NotFound />;

  const MDX = doc.default;
  const { title, description } = doc.frontmatter;

  return (
    <OverviewContainer>
      <div className="max-w-[720px] px-6 pt-14 pb-12 space-y-10 overflow-hidden text-foreground">
        <div>
          <h1 className="text-[32px] leading-[1.15] font-bold tracking-tight mb-3 text-foreground">
            {title}
          </h1>
          {description && <p className="text-muted-foreground text-[15px]">{description}</p>}
        </div>

        {/* section divider matching overview page */}
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="text-[15px] leading-relaxed">
          <div className="prose flex-1">
            <MDX components={getMDXComponents()} />
          </div>
        </div>
      </div>
    </OverviewContainer>
  );
}
