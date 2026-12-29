import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Portrait({
  className,
  priority,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-ink-line bg-ink-muted",
        className,
      )}
    >
      <Image
        src={profile.portrait}
        alt="Abhiram Varma"
        fill
        priority={priority}
        sizes="(max-width: 768px) 88vw, 380px"
        className="object-cover object-[center_18%]"
      />
    </div>
  );
}
