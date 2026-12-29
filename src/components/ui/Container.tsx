import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  panel?: boolean;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-site px-5 sm:px-8", className)}>{children}</div>
  );
}
