import Link from "next/link";
import { Button } from "@/components/ui/button";
import { APP_NAME, NAV_LINKS } from "@/lib/constants";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2 font-heading font-bold text-xl">
                    <span className="text-primary">✦</span>
                    <span>{APP_NAME}</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="transition-colors hover:text-primary text-foreground/80"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* CTA */}
                <div className="flex items-center gap-4">
                    <Button size="sm" className="hidden md:inline-flex font-semibold">
                        Book Demo
                    </Button>
                </div>
            </div>
        </header>
    );
}
