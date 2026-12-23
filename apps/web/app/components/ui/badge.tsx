import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cased } from "~/lib/text-case";
import { cn } from "~/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-neutral-100 text-neutral-800",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        outline: "text-neutral-800",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  /**
   * Default `label`: Label Case, for a category or a tag. A status badge says
   * `upper`. `none` keeps the text as typed.
   */
  textCase?: "upper" | "label" | "none";
}

function Badge({ className, variant, textCase = "label", children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {cased(children, textCase)}
    </div>
  );
}

export { Badge, badgeVariants };
