import type { MDXComponents } from "mdx/types";
import { useRef, type CSSProperties, type ComponentProps, type ReactNode } from "react";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Link from "fumadocs-core/link";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { useSmoothCorners } from "@lisse/react";
import {
  IconBrandApple,
  IconBrandDebian,
  IconBrandWindows,
  IconHelp,
  IconSettings,
} from "@tabler/icons-react";
import { CircleCheck, CircleX, Info, Lightbulb, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Smooth, SMOOTH_LG, smoothCornerOptions } from "@/components/ui/smooth";

const CARD_ICONS: Record<string, ReactNode> = {
  "Windows Installation": <IconBrandWindows size={16} stroke={1.75} />,
  "macOS Installation": <IconBrandApple size={16} stroke={1.75} />,
  "Linux Installation": <IconBrandDebian size={16} stroke={1.75} />,
  Configuration: <IconSettings size={16} stroke={1.75} />,
  FAQ: <IconHelp size={16} stroke={1.75} />,
};

function Card({
  icon,
  title,
  href,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  href?: string;
  className?: string;
}) {
  const resolvedIcon = icon ?? (typeof title === "string" ? CARD_ICONS[title] : null);
  const classNames = cn(
    "flex items-center gap-2.5 bg-card px-4 py-2.5 text-sm font-bold leading-none text-foreground no-underline transition-colors hover:bg-secondary",
    className,
  );
  const content = (
    <>
      {resolvedIcon ? (
        <span className="inline-flex shrink-0 text-muted-foreground [&_svg]:block">
          {resolvedIcon}
        </span>
      ) : null}
      <span>{title}</span>
    </>
  );

  if (href) {
    return (
      <Smooth as={Link} href={href} cornerRadius={SMOOTH_LG} className={classNames}>
        {content}
      </Smooth>
    );
  }

  return (
    <Smooth cornerRadius={SMOOTH_LG} className={classNames}>
      {content}
    </Smooth>
  );
}

const CALLOUT_ICON_CLASS = "size-5 -me-0.5 fill-(--callout-color) text-fd-card";

const CALLOUT_ICONS: Record<string, ReactNode> = {
  info: <Info className={CALLOUT_ICON_CLASS} />,
  warning: <TriangleAlert className={CALLOUT_ICON_CLASS} />,
  error: <CircleX className={CALLOUT_ICON_CLASS} />,
  success: <CircleCheck className={CALLOUT_ICON_CLASS} />,
  idea: <Lightbulb className="size-5 -me-0.5 fill-(--callout-color) text-(--callout-color)" />,
};

type CalloutType = "info" | "warn" | "error" | "success" | "warning" | "tip" | "idea";

// @note fumadocs callout rebuilt with lisse smooth corners
function SmoothCallout({
  children,
  title,
  type = "info",
  icon,
  className,
  style,
  ...props
}: {
  children?: ReactNode;
  title?: ReactNode;
  type?: CalloutType;
  icon?: ReactNode;
} & Omit<ComponentProps<"div">, "title">) {
  const resolvedType = type === "warn" ? "warning" : type === "tip" ? "info" : type;

  return (
    <Smooth
      cornerRadius={SMOOTH_LG}
      className={cn(
        "flex gap-2 my-4 border bg-fd-card p-3 ps-1 text-sm text-fd-card-foreground shadow-md",
        className,
      )}
      style={
        {
          "--callout-color": `var(--color-fd-${resolvedType}, var(--color-fd-muted))`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <div role="none" className="w-0.5 bg-(--callout-color)/50 rounded-sm" />
      {icon ?? CALLOUT_ICONS[resolvedType]}
      <div className="flex flex-col gap-2 min-w-0 flex-1">
        {title && <p className="font-bold my-0!">{title}</p>}
        <div className="text-fd-muted-foreground prose-no-margin empty:hidden">{children}</div>
      </div>
    </Smooth>
  );
}

// @note fumadocs code block wrapped with lisse smooth corners
function SmoothCodeBlock({ children, className, style, ...props }: ComponentProps<typeof CodeBlock>) {
  const ref = useRef<HTMLElement>(null);

  useSmoothCorners(ref, smoothCornerOptions(SMOOTH_LG), {
    fallbackBorderRadius: `${SMOOTH_LG}px`,
  });

  return (
    <CodeBlock
      ref={ref}
      {...props}
      className={cn("rounded-none", className)}
      style={{ borderRadius: `${SMOOTH_LG}px`, ...style }}
    >
      <Pre>{children}</Pre>
    </CodeBlock>
  );
}

export function getMDXComponents(components: MDXComponents = {}): MDXComponents {
  return {
    ...defaultMdxComponents,
    Card,
    Callout: SmoothCallout,
    pre: SmoothCodeBlock,
    ...components,
  };
}
