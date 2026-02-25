import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  badge?: string;
  title: string;
  description?: string;
  titleId?: string;
  centered?: boolean;
  className?: string;
};

export function SectionHeading({
  badge,
  title,
  description,
  titleId,
  centered = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", centered && "text-center", className)}>
      {badge ? (
        <Badge className={cn(centered && "mx-auto w-fit")} variant="default">
          {badge}
        </Badge>
      ) : null}
      <h2 id={titleId} className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-sm text-muted-foreground md:text-base",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
