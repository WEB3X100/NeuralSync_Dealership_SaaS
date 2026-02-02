import { APP_NAME } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="border-t border-border/40 bg-zinc-950 py-6 md:py-0">
            <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row max-w-screen-2xl px-4 md:px-8">
                <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built for Dealerships. © {new Date().getFullYear()} {APP_NAME}.
                    </p>
                </div>
            </div>
        </footer>
    );
}
