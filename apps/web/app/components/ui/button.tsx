import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { sentenceCaseChildren } from "~/lib/text-case";
import { cn } from "~/lib/utils";
import { Spinner } from "./spinner";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/80",
        outline: "border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 hover:text-neutral-800 active:bg-neutral-100/80",
        secondary: "bg-neutral-100 text-neutral-800 hover:bg-neutral-100/80 active:bg-neutral-100/70",
        ghost: "hover:bg-neutral-100 hover:text-neutral-800 active:bg-neutral-100/80",
        link: "text-primary underline-offset-4 hover:underline active:scale-100",
        cta: "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80 shadow-raised hover:shadow-overlay transition-all",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  /**
   * Default `sentence`: the label in sentence case, whatever was typed ("Meet
   * our team", not "Meet Our Team"; lib/text-case.ts sentenceCase keeps
   * acronyms, inner capitals and the brand's proper names). `none` leaves a
   * label as written, for one that is a name rather than an action.
   */
  textCase?: "sentence" | "none";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      textCase = "sentence",
      children: rawChildren,
      disabled,
      ...props
    },
    ref,
  ) => {
    const children = textCase === "sentence" ? sentenceCaseChildren(rawChildren) : rawChildren;
    if (asChild) {
      return (
        <Slot
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <Spinner size="sm" />
            <span>{children}</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
