import { cn } from "@/lib/utils";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  return (
    <header className={cn("bg-primary text-primary-foreground py-4 px-6 shadow-lg", className)}>
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Physics Problem Solver - Ball Path Simulator
          </h1>
          <p className="text-primary-foreground/80 mt-1 text-sm md:text-base">
            Create paths, measure distances, angles & heights, and solve physics problems
          </p>
        </div>
      </div>
    </header>
  );
}
