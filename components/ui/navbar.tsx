import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  return (
    <header className="mb-6 flex items-center justify-between p-6">
      <Link href="/">
        <h1 className="text-pretty text-2xl font-semibold text-foreground">
          NAMASTE -ICD
        </h1>
      </Link>
      <div className="flex items-center gap-4">
        <Link
          href="/demo"
          className="text-sm text-foreground underline underline-offset-4 hover:text-primary"
          aria-label="Live Demo"
        >
          Live Demo
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger className="text-sm text-foreground underline underline-offset-4 hover:text-primary">
            Docs
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Link href="/docs/getting-started">Getting Started</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/docs/api">API Reference</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/examples">Examples</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/docs">All Documentation</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Link
          href="/about"
          className="text-sm text-foreground underline underline-offset-4 hover:text-primary"
          aria-label="About"
        >
          About
        </Link>
      </div>
    </header>
  );
}
