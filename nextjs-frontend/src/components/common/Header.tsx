import { Button } from "@/components/ui/button";

export default function Header() {
    return (
        <header className="flex h-16 items-center justify-between border-b px-6">
            <div className="font-semibold">
                ReactEdge
            </div>

            <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                    test
                </span>

                <Button
                    variant="outline"
                    size="sm"
                >
                    buttomn
                </Button>
            </div>
        </header>
    );
}