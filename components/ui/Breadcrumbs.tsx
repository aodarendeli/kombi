import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  variant = "light",
}: {
  items: { name: string; path: string }[];
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("text-sm", dark ? "text-white/60" : "text-slate-500")}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {i > 0 && (
                <ChevronRight
                  className={cn("size-3.5", dark ? "text-white/30" : "text-slate-300")}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn("font-medium", dark ? "text-white" : "text-slate-700")}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={cn(
                    "hover:underline",
                    dark ? "hover:text-white" : "hover:text-brand-700",
                  )}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
