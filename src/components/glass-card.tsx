import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  dark = false,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={cn(
        "rounded-2xl p-7 transition-transform duration-200 ease-out hover:-translate-y-0.5",
        dark ? "glass-card-dark" : "glass-card",
        className
      )}
    >
      {children}
    </div>
  );
}
