"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const GLOBAL_NAV = [
  { href: "/studio", label: "Dashboard" },
  { href: "/studio/clients", label: "Clients" },
  { href: "/studio/projects", label: "Projects" },
  { href: "/studio/settings", label: "Settings" },
];

const PROJECT_NAV = [
  { sub: "", label: "Overview" },
  { sub: "media", label: "Media" },
  { sub: "analysis", label: "AI Analysis" },
  { sub: "story", label: "Story" },
  { sub: "scenes", label: "Scenes" },
  { sub: "themes", label: "Themes" },
  { sub: "preview", label: "Preview" },
  { sub: "qa", label: "QA" },
  { sub: "publish", label: "Publish" },
];

export function StudioNav({ projectName }: { projectName?: string }) {
  const pathname = usePathname();
  const projectId = /^\/studio\/projects\/([0-9a-fA-F-]{36})/.exec(pathname)?.[1];
  return (
    <nav className="flex flex-col gap-6">
      <div>
        <div className="eyebrow mb-2 px-2">Studio</div>
        <div className="flex flex-col gap-0.5">
          {GLOBAL_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              data-active={item.href === "/studio" ? pathname === "/studio" : pathname.startsWith(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {projectId ? (
        <div>
          <div className="eyebrow mb-2 px-2 truncate">{projectName ?? "Project"}</div>
          <div className="flex flex-col gap-0.5">
            {PROJECT_NAV.map((item) => {
              const href = `/studio/projects/${projectId}${item.sub ? `/${item.sub}` : ""}`;
              return (
                <Link key={href} href={href} className="nav-link" data-active={pathname === href}>
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
