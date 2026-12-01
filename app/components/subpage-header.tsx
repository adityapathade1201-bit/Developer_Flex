import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "./theme-provider";

export function SubpageHeader({ backHref = "/#work", label = "Back to the doors" }: { backHref?: string; label?: string }) {
  return (
    <header className="category-nav">
      <Link className="back-to-doors" href={backHref}>
        <ArrowLeft size={17} aria-hidden="true" /> {label}
      </Link>
      <ThemeToggle />
    </header>
  );
}
