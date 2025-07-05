import { GraduationCap } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold text-foreground font-headline">
            Sahayak AI Teaching Companion
          </h1>
        </div>
      </div>
    </header>
  );
}
