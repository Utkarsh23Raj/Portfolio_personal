import { cn } from "@/lib/utils"

interface WorkCardProps {
  title: string
  description: string
  tags?: string[]
  link?: string
  className?: string
}

export function WorkCard({ title, description, tags, link, className }: WorkCardProps) {
  const Wrapper = link ? "a" : "div"
  const wrapperProps = link ? { href: link, target: "_blank", rel: "noopener noreferrer" } : {}

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "block p-4 rounded-lg bg-secondary/40 border border-foreground/5",
        "transition-all duration-200",
        link && "hover:bg-secondary hover:shadow-md hover:-translate-y-1 cursor-pointer",
        className
      )}
    >
      <h3 className="font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{description}</p>
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Wrapper>
  )
}
