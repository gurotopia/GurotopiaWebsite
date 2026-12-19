import { Link, useRouterState, type LinkProps } from "@tanstack/react-router";
import { useState, useEffect, type ElementType } from "react";
import { useTheme } from "next-themes";
import {
  IconHome,
  IconBook,
  IconBrandWindows,
  IconBrandDebian,
  IconBrandApple,
  IconSettings,
  IconHelp,
  IconExternalLink,
  IconSun,
  IconMoon,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import { FaGithub, FaDiscord } from "react-icons/fa6";
import { Smooth, SMOOTH_LG, SMOOTH_MD } from "@/components/ui/smooth";
import { FAQ_ENTRIES } from "@/lib/faq";

const LOGO_URL =
  "https://raw.githubusercontent.com/YoruAkio/ProjectAssets/refs/heads/main/akio/guro/logo.png";

const navItems = [
  { to: "/", label: "Overview", icon: IconHome },
  { to: "/introduction", label: "Introduction", icon: IconBook },
] as const;

const guidesItems = [
  { to: "/installation/windows", label: "Windows Install", icon: IconBrandWindows },
  { to: "/installation/macos", label: "macOS Install", icon: IconBrandApple },
  { to: "/installation/linux", label: "Linux Install", icon: IconBrandDebian },
  { to: "/configuration", label: "Configuration", icon: IconSettings },
] as const;

const externalLinks = [
  { href: "https://github.com/gurotopia", label: "GitHub", icon: FaGithub },
  { href: "https://discord.gg/zzWHgzaF7J", label: "Discord", icon: FaDiscord },
];

// @note renders a single nav link with active indicator and tabler icon
function NavItem({
  to,
  label,
  icon: Icon,
  onClick,
}: {
  to: LinkProps["to"];
  label: string;
  icon: ElementType;
  onClick?: () => void;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isActive = pathname === to;

  return (
    <li>
      <Link
        to={to}
        onClick={onClick}
        className={`relative flex items-center gap-2 py-1.5 text-[14px] transition-colors ${
          isActive
            ? "text-foreground font-bold"
            : "text-muted-foreground hover:text-foreground/80"
        }`}
      >
        {isActive && (
          <span className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-[2px] h-[16px] bg-foreground rounded-full transition-colors" />
        )}
        <Icon size={16} stroke={1.75} className="shrink-0" />
        {label}
      </Link>
    </li>
  );
}

const FAQ_TREE_ROW = "group relative flex items-center gap-2 py-1 text-[12.5px] leading-snug transition-colors";

// @note FAQ entry with a flat tree of FAQ pages; the vertical line drops from under the icon
function FaqTreeItem({ onClick }: { onClick?: () => void }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isFaqActive = pathname.startsWith("/faq");

  return (
    <li>
      <Link
        to={FAQ_ENTRIES[0].href}
        onClick={onClick}
        className={`relative flex items-center gap-2 py-1.5 text-[14px] transition-colors ${
          isFaqActive
            ? "text-foreground font-bold"
            : "text-muted-foreground hover:text-foreground/80"
        }`}
      >
        {isFaqActive && (
          <span className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-[2px] h-[16px] bg-foreground rounded-full transition-colors" />
        )}
        <IconHelp size={16} stroke={1.75} className="shrink-0" />
        <span>FAQ</span>
        <span
          className={`ml-auto inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 text-[10px] leading-none font-bold tabular-nums transition-colors ${
            isFaqActive ? "bg-foreground/10 text-foreground" : "bg-muted text-muted-foreground"
          }`}
          aria-label={`${FAQ_ENTRIES.length} FAQ entries`}
        >
          {FAQ_ENTRIES.length}
        </span>
      </Link>

      <ul className="relative ml-2 pl-4 pb-1">
        {FAQ_ENTRIES.map((entry, index) => {
          const isActive = pathname === entry.href;
          const isLast = index === FAQ_ENTRIES.length - 1;

          return (
            <li key={entry.href}>
              <Link
                to={entry.href}
                onClick={onClick}
                aria-current={isActive ? "page" : undefined}
                className={`${FAQ_TREE_ROW} ${
                  isActive
                    ? "text-foreground font-bold"
                    : "text-muted-foreground hover:text-foreground/80"
                }`}
              >
                {isLast ? (
                  // @note last branch stops at the tick and bends into it with a rounded corner
                  <svg
                    aria-hidden="true"
                    width="12"
                    height="14"
                    viewBox="0 0 12 14"
                    fill="none"
                    className={`pointer-events-none absolute -left-4 top-0 overflow-visible transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-border group-hover:text-foreground/40"
                    }`}
                  >
                    <path
                      d="M 0.75 0 V 6.75 A 6 6 0 0 0 6.75 12.75 H 11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                ) : (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-4 top-0 bottom-0 w-[1.5px] bg-border"
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -left-4 top-[12px] h-[1.5px] w-[11px] transition-colors ${
                        isActive ? "bg-foreground" : "bg-border group-hover:bg-foreground/40"
                      }`}
                    />
                  </>
                )}
                <span className="min-w-0 flex-1">{entry.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

// @note external link with brand icon plus outbound arrow
function ExternalItem({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: ElementType;
}) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 py-1.5 text-[14px] text-muted-foreground hover:text-foreground/80 transition-colors"
      >
        <Icon size={16} className="shrink-0" />
        <span className="min-w-0 flex-1">{label}</span>
        <IconExternalLink size={12} stroke={1.75} className="opacity-40 shrink-0" />
      </a>
    </li>
  );
}

// @note theme toggle button
function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-6 h-6" />;

  return (
    <Smooth
      as="button"
      cornerRadius={SMOOTH_MD}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="p-1.5 text-muted-foreground hover:text-foreground/80 hover:bg-muted transition-all"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? (
        <IconSun size={14} stroke={1.75} />
      ) : (
        <IconMoon size={14} stroke={1.75} />
      )}
    </Smooth>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  const sidebarContent = (
    <>
      {/* logo */}
      <div className="pt-12 md:pt-16 pb-8">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={LOGO_URL} width={28} height={28} alt="Gurotopia" />
          <span className="text-[15px] font-bold text-foreground transition-colors">
            Gurotopia
          </span>
        </Link>
      </div>

      {/* nav */}
      <nav className="flex-1 overflow-y-auto">
        <ul className="space-y-0.5 mb-6 pl-3">
          {navItems.map((item) => (
            <NavItem key={item.to} {...item} onClick={() => setOpen(false)} />
          ))}
        </ul>

        <p className="pl-3 mb-2 text-[11px] font-medium text-foreground/70 uppercase tracking-widest transition-colors">
          Guides
        </p>
        <ul className="space-y-0.5 mb-6 pl-3">
          {guidesItems.map((item) => (
            <NavItem key={item.to} {...item} onClick={() => setOpen(false)} />
          ))}
          <FaqTreeItem onClick={() => setOpen(false)} />
        </ul>

        <p className="pl-3 mb-2 text-[11px] font-medium text-foreground/70 uppercase tracking-widest transition-colors">
          Links
        </p>
        <ul className="space-y-0.5 pl-3">
          {externalLinks.map((item) => (
            <ExternalItem key={item.href} {...item} />
          ))}
        </ul>
      </nav>

      {/* footer */}
      <div className="py-4 flex items-center justify-between">
        <span className="text-[12px] text-muted-foreground transition-colors">
          early development
        </span>
        <ThemeToggle />
      </div>
    </>
  );

  return (
    <>
      {/* mobile topbar */}
      <div className="fixed top-0 left-0 right-0 z-50 md:hidden flex items-center justify-between px-6 h-14 bg-background/90 backdrop-blur-md border-b border-border/60 transition-colors">
        <Link to="/" className="flex items-center gap-2">
          <img src={LOGO_URL} width={24} height={24} alt="Gurotopia" />
          <span className="text-[14px] font-bold text-foreground">Gurotopia</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Smooth
            as="button"
            cornerRadius={SMOOTH_LG}
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center w-9 h-9 hover:bg-muted text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <IconX size={18} stroke={1.75} /> : <IconMenu2 size={18} stroke={1.75} />}
          </Smooth>
        </div>
      </div>

      {/* mobile backdrop */}
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/10 dark:bg-black/30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* mobile dropdown */}
      <aside
        className={`fixed top-14 left-0 right-0 z-40 max-h-[calc(100vh-3.5rem)] overflow-y-auto flex flex-col bg-background/95 backdrop-blur-md border-b border-border/60 px-6 pb-4 transition-all duration-200 md:hidden ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="pt-3">
          <ul className="space-y-0.5 mb-4 pl-3">
            {navItems.map((item) => (
              <NavItem key={item.to} {...item} onClick={() => setOpen(false)} />
            ))}
          </ul>
          <p className="pl-3 mb-2 text-[11px] font-medium text-foreground/70 uppercase tracking-widest transition-colors">
            Guides
          </p>
          <ul className="space-y-0.5 mb-4 pl-3">
            {guidesItems.map((item) => (
              <NavItem key={item.to} {...item} onClick={() => setOpen(false)} />
            ))}
            <FaqTreeItem onClick={() => setOpen(false)} />
          </ul>
          <p className="pl-3 mb-2 text-[11px] font-medium text-foreground/70 uppercase tracking-widest transition-colors">
            Links
          </p>
          <ul className="space-y-0.5 pl-3">
            {externalLinks.map((item) => (
              <ExternalItem key={item.href} {...item} />
            ))}
          </ul>
        </nav>
      </aside>

      {/* desktop sidebar */}
      <aside className="hidden md:flex flex-col w-[220px] shrink-0 sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>
    </>
  );
}
