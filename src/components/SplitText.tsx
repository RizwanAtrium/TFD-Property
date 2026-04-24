import { cn } from "@/lib/utils";

type SplitTextProps = {
  as?: "h1" | "h2" | "h3" | "p";
  children: string;
  className?: string;
};

export function SplitText({ as: Tag = "h2", children, className }: SplitTextProps) {
  return (
    <Tag className={cn("split-heading", className)}>
      {children.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="split-word-wrap">
          <span data-split-word className="split-word">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
